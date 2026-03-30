from flask import Flask, request, jsonify
from flask_cors import CORS
from analyzer import analyze_resume
from utils import extract_text_from_pdf

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    return "AI Resume Analyzer API Running 🚀"

@app.route('/analyze', methods=['POST'])
def analyze():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files['file']

    if file.filename.endswith('.pdf'):
        text = extract_text_from_pdf(file)
    else:
        return jsonify({"error": "Only PDF supported"}), 400

    result = analyze_resume(text)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)