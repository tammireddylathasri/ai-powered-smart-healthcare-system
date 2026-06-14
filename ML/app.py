from pathlib import Path

import joblib
import numpy as np
from flask import Flask, jsonify, request
from flask_cors import CORS


BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "model.pkl"
SYMPTOM_ENCODER_PATH = BASE_DIR / "symptom_encoder.pkl"
LABEL_ENCODER_PATH = BASE_DIR / "label_encoder.pkl"

app = Flask(__name__)
CORS(app)

model = joblib.load(MODEL_PATH)
symptom_encoder = joblib.load(SYMPTOM_ENCODER_PATH)
label_encoder = joblib.load(LABEL_ENCODER_PATH)


@app.get("/health")
def health():
    return jsonify({"success": True, "message": "ML API is running"})


@app.post("/predict")
def predict():
    payload = request.get_json(silent=True) or {}
    symptoms = payload.get("symptoms", [])

    if not isinstance(symptoms, list) or not symptoms:
        return jsonify({"error": "symptoms must be a non-empty list"}), 400

    cleaned = [str(symptom).strip().lower() for symptom in symptoms if str(symptom).strip()]
    if not cleaned:
        return jsonify({"error": "at least one valid symptom is required"}), 400

    encoded = symptom_encoder.transform([cleaned])
    probabilities = model.predict_proba(encoded)[0]
    prediction_index = int(np.argmax(probabilities))
    specialization = label_encoder.inverse_transform([prediction_index])[0]
    confidence = f"{probabilities[prediction_index] * 100:.0f}%"

    return jsonify({
        "specialization": specialization,
        "confidence": confidence
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
