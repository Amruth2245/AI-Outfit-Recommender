from flask import Flask, request, jsonify
from flask_cors import CORS
import os

from fashion_ai import analyze_fashion

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.route("/")
def home():
    return "AI Fashion Stylist Backend Running 🚀"


@app.route("/upload", methods=["POST"])
def upload():

    if "image" not in request.files:
        return jsonify({"message": "No image uploaded"}), 400

    image = request.files["image"]

    filepath = os.path.join(UPLOAD_FOLDER, image.filename)
    image.save(filepath)

    analysis = analyze_fashion(filepath)

    return jsonify({
        "analysis": analysis
    })


if __name__ == "__main__":
    app.run(debug=True)