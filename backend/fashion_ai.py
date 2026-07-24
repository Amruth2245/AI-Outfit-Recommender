import google.generativeai as genai
from PIL import Image
import os
from dotenv import load_dotenv

# Load .env file
load_dotenv()

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# Load Gemini model
model = genai.GenerativeModel("gemini-2.5-flash")


def analyze_fashion(image_path):

    image = Image.open(image_path)

    prompt = """
You are a professional fashion stylist.

Analyze this person's outfit.

Return the result in the following format:

Top Wear:
Bottom Wear:
Footwear:
Primary Colors:
Style:
Occasion:
Fashion Score (out of 10):
Suggestions:
"""

    response = model.generate_content([prompt, image])

    return response.text