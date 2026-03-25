import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("No API key found in .env")
    exit()

print(f"API Key loaded (starts with {api_key[:4]}...)")

genai.configure(api_key=api_key)

print("Attempting generation with gemini-2.0-flash...")
try:
    model = genai.GenerativeModel('gemini-2.0-flash')
    response = model.generate_content("Give me a one-sentence tip for tomato plants.")
    print("SUCCESS! Generated text:")
    print(response.text)
except Exception as e:
    print(f"FAILED with gemini-2.0-flash: {e}")
    print("Attempting fallback with gemini-2.5-flash...")
    try:
        model = genai.GenerativeModel('gemini-2.5-flash')
        response = model.generate_content("Give me a one-sentence tip for tomato plants.")
        print("SUCCESS! Generated text:")
        print(response.text)
    except Exception as e2:
        print(f"FAILED with gemini-2.5-flash: {e2}")
