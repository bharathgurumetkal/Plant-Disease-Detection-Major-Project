import os
import uuid
import json
import traceback
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import tensorflow as tf
from tensorflow import keras
from dotenv import load_dotenv

import google.generativeai as genai

# Utils
from utils.preprocess import preprocess_image, load_original_image
from utils.gradcam import generate_gradcam_heatmap, overlay_heatmap
from utils.severity import calculate_severity

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# ==============================
# Gemini Configuration
# ==============================
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    print("WARNING: GEMINI_API_KEY not found in .env file. AI features will be disabled.")
else:
    genai.configure(api_key=GEMINI_API_KEY)
    print("Gemini API Configured Successfully")

def generate_smart_advice(disease_name, confidence):
    """
    Generates actionable advice using Google Gemini API.
    Returns a dictionary with structured advice.
    """

    if not GEMINI_API_KEY:
        print("ERROR: GEMINI_API_KEY is missing or empty.")
        return {
            "error": "AI service unavailable. Please configure API key.",
            "description": "API Key is missing. Please check your backend .env file.",
            "treatment_steps": ["Consult a local agriculturist."],
            "organic_solutions": ["Neem oil spray (general)"],
            "chemical_solutions": ["Copper fungicide (general)"],
            "preventive_measures": ["Improve air circulation", "Avoid overhead watering"]
        }

    try:
        # Configure API key again to be sure
        genai.configure(api_key=GEMINI_API_KEY)
        
        prompt = f"""
        Act as an expert agricultural scientist and plant pathologist.
        Analyze the disease '{disease_name}' which was detected with {confidence}% confidence.

        Provide a detailed, actionable JSON response with the following structure:
        {{
            "description": "Brief description of the disease and its impact.",
            "treatment_steps": ["Step 1", "Step 2", "Step 3"],
            "organic_solutions": ["Solution 1", "Solution 2"],
            "chemical_solutions": ["Solution 1", "Solution 2"],
            "fertilizer_advice": "Specific fertilizer recommendations during this infection.",
            "irrigation_advice": "Watering adjustments needed.",
            "next_7_days": ["Day 1-2: Action", "Day 3-4: Action", "Day 5-7: Action"],
            "preventive_measures": ["Measure 1", "Measure 2", "Measure 3"]
        }}
        
        Keep the response strictly valid JSON. Do not add markdown formatting like ```json.
        """
        
        # Try available model
        try:
            print(f"Attempting to generate advice using gemini-2.0-flash...")
            model = genai.GenerativeModel('gemini-2.0-flash')
            response = model.generate_content(prompt)
        except Exception as e:
            print(f"Primary model failed, trying fallback to gemini-2.5-flash: {e}")
            model = genai.GenerativeModel('gemini-2.5-flash')
            response = model.generate_content(prompt)
            
        text_response = response.text.strip()
        
        # Clean up if model adds markdown
        if text_response.startswith("```json"):
            text_response = text_response[7:]
        if text_response.endswith("```"):
            text_response = text_response[:-3]
            
        return json.loads(text_response)
        
    except Exception as e:
        print(f"CRITICAL GEMINI ERROR: {str(e)}")
        traceback.print_exc()
        return {
            "error": "AI generation failed",
            "description": f"AI Error: {str(e)}. Please check backend console for details.",
            "treatment_steps": ["Isolate affected plants", "Remove infected leaves"],
            "preventive_measures": ["Monitor other plants"]
        }

# ==============================
# Folders
# ==============================
UPLOAD_FOLDER = "uploads"
HEATMAP_FOLDER = "uploads/heatmaps"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(HEATMAP_FOLDER, exist_ok=True)

# ==============================
# Load Model
# ==============================
MODEL_PATH = "model/PlantDetectionModel.h5"

print("Loading model...")
try:
    model = keras.models.load_model(MODEL_PATH)
    print("Model loaded successfully!")
    print("Model Input Shape:", model.input_shape)
    IMG_SIZE = model.input_shape[1]
    print("Using IMG_SIZE =", IMG_SIZE)
except Exception as e:
    print(f"Error loading model: {e}")
    exit(1)

# ==============================
# Class Names (MUST match training order)
# ==============================
CLASS_NAMES = [
    "Citrus",
    "Pepper Bacterial Spot",
    "Healthy Pepper",
    "Potato Early Blight",
    "Potato Late Blight",
    "Healthy Potato",
    "Tomato Target Spot",
    "Tomato Yellow Curl Virus",
    "Tomato Mosaic Virus",
    "Tomato Bacterial Spot",
    "Tomato Early Blight",
    "Tomato Late Blight",
    "Tomato Leaf Mold",
    "Tomato Septoria Leaf Spot",
    "Tomato Spider Mite",
    "Healthy Tomato"
]

# ==============================
# Routes
# ==============================

@app.route("/")
def home():
    return jsonify({
        "status": "Server Running",
        "model_loaded": True,
        "input_size": IMG_SIZE,
        "ai_enabled": bool(GEMINI_API_KEY)
    })


@app.route("/analyze", methods=["POST"])
def analyze():
    try:
        if "image" not in request.files:
            return jsonify({"error": "No image uploaded"}), 400

        file = request.files["image"]

        if file.filename == "":
            return jsonify({"error": "No file selected"}), 400

        # Save uploaded file
        filename = str(uuid.uuid4()) + ".jpg"
        filepath = os.path.join(UPLOAD_FOLDER, filename)
        file.save(filepath)

        # ==============================
        # Preprocess Image
        # ==============================
        img = preprocess_image(filepath, IMG_SIZE)

        # ==============================
        # Prediction
        # ==============================
        predictions = model.predict(img, verbose=0)
        pred_index = int(predictions.argmax())
        confidence = float(predictions[0][pred_index])
        predicted_class = CLASS_NAMES[pred_index]

        # ==============================
        # Load Original Image
        # ==============================
        original_img = load_original_image(filepath)

        # ==============================
        # Grad-CAM
        # ==============================
        img_tensor = tf.convert_to_tensor(img)

        try:
            heatmap = generate_gradcam_heatmap(
                model=model,
                img_array=img_tensor,
                pred_index=pred_index
            )

            overlay = overlay_heatmap(original_img, heatmap)

            heatmap_filename = "heatmap_" + filename
            heatmap_path = os.path.join(HEATMAP_FOLDER, heatmap_filename)

            import cv2
            cv2.imwrite(
                heatmap_path,
                cv2.cvtColor(overlay, cv2.COLOR_RGB2BGR)
            )
            
            heatmap_url = f"/heatmaps/{heatmap_filename}"
            
            # Severity Calculation
            severity_info = calculate_severity(
                heatmap=heatmap,
                original_img=original_img,
                percentile=85
            )
            
        except Exception as e:
            print(f"Grad-CAM/Severity Error: {e}")
            heatmap_url = None
            severity_info = {"severity_percentage": 0, "severity_level": "Unknown"}

        # ==============================
        # AI Smart Advice (Gemini)
        # ==============================
        print(f"Generating AI advice for: {predicted_class}...")
        ai_advice = generate_smart_advice(predicted_class, round(confidence * 100, 2))

        # ==============================
        # Final Response
        # ==============================
        result = {
            "prediction": predicted_class,
            "confidence": round(confidence * 100, 2),
            "severity_percentage": severity_info["severity_percentage"],
            "severity_level": severity_info["severity_level"],
            "heatmap_url": heatmap_url,
            "ai_advice": ai_advice
        }

        # Cleanup uploaded file
        if os.path.exists(filepath):
            os.remove(filepath)

        return jsonify(result)

    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500


@app.route("/heatmaps/<filename>")
def serve_heatmap(filename):
    return send_from_directory(HEATMAP_FOLDER, filename)


if __name__ == "__main__":
    app.run(debug=True)
