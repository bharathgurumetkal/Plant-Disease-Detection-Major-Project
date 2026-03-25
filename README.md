# Plant Disease Detection System

A complete AI-driven web application to detect plant diseases from leaf images. The system uses a deep learning model (TensorFlow/Keras) to classify the disease and visualizes the affected regions using Grad-CAM heatmaps. Additionally, it integrates Google's Gemini AI to provide actionable treatment and prevention advice.

---

## 🚀 Features
- **Accurate Disease Detection**: Identifies healthy and diseased crops (e.g., Tomato, Potato, Pepper) via a trained Convolutional Neural Network.
- **Visual Intelligence (Grad-CAM)**: Generates heatmaps outlining exactly which parts of the leaf the AI focused on to make its prediction.
- **Smart AI Advice**: Built-in integration with Google Gemini to offer customized, immediate feedback including organic and chemical treatment solutions, preventive measures, and watering adjustments based on the diagnosis.
- **Modern User Interface**: A responsive, smooth, and interactive frontend built with React, Tailwind CSS, and Framer Motion.

---

## 🛠️ Tech Stack
**Frontend:**
- [React](https://reactjs.org/) (Create React App)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) (Animations)
- [Axios](https://axios-http.com/)

**Backend:**
- [Flask](https://flask.palletsprojects.com/) (Python Server)
- [TensorFlow / Keras](https://www.tensorflow.org/) (Machine Learning)
- [OpenCV](https://opencv.org/) (Image Processing for Heatmaps)
- [Google Generative AI](https://aistudio.google.com/) (Gemini API for Smart Advice)

---

## 📋 Prerequisites
Before running this project, ensure you have the following installed on your system:
- **Node.js** (v14 or higher) & **npm**
- **Python** (v3.8 to v3.11 recommended for TensorFlow compatibility)
- **Git** (optional, for cloning)

---

## ⚙️ How to Setup and Run Locally

### 1. Backend Setup

Open a terminal and navigate to the backend folder:
```bash
cd backend
```

**(Recommended) Create and activate a Python virtual environment:**
- On Windows:
  ```bash
  python -m venv venv
  .\venv\Scripts\activate
  ```
- On Mac/Linux:
  ```bash
  python3 -m venv venv
  source venv/bin/activate
  ```

**Install Backend Dependencies:**
```bash
pip install -r requirements.txt
```

**Environment Variables:**
Create a `.env` file in the `backend` directory and add your Google Gemini API key:
```env
GEMINI_API_KEY=your_actual_api_key_here
```
*(If you do not have a key, you can get one from Google AI Studio. Note: AI features will be disabled if the key is missing, but disease detection will still work).*

**Start the Flask Server:**
```bash
python app.py
```
*The backend server will start running at `http://localhost:5000` or `http://127.0.0.1:5000`.*

---

### 2. Frontend Setup

Open a **new** terminal window and navigate to the frontend folder:
```bash
cd frontend
```

**Install Frontend Dependencies:**
```bash
npm install
```

**Start the React Development Server:**
```bash
npm start
```
*The web app should automatically open in your default browser at `http://localhost:3000`.*

---

## 💡 Usage Guide
1. Run both the backend and frontend servers.
2. Open your browser and go to `http://localhost:3000`.
3. Upload an image of a plant leaf using the provided drag-and-drop UI.
4. The system will process the image, highlighting the disease severity and serving you the prediction result and AI-based cultivation advice.

---

## ⚠️ Troubleshooting
- **Frontend isn't connecting to Backend?** Ensure that the backend is actively running on port 5000 and that CORS is allowed (handled by `Flask-Cors` automatically).
- **Gemini API Errors?** Double-check that your API key is correctly written in the backend's `.env` file without any extra quotes or spaces.
- **Missing Modules during execution?** Be sure to activate your virtual environment before running the python server.

