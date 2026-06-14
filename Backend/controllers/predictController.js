const { predictSpecialization } = require('../services/mlService');
const { getDoctorsBySpecialization } = require('../models/doctorModel');

async function predict(req, res, next) {
  try {
    const { symptoms } = req.body;
    if (!Array.isArray(symptoms) || symptoms.length === 0) {
      return res.status(400).json({ success: false, message: 'Symptoms must be a non-empty array' });
    }

    const cleanedSymptoms = symptoms.map((symptom) => String(symptom).trim().toLowerCase()).filter(Boolean);
    const prediction = await predictSpecialization(cleanedSymptoms);
    const doctors = await getDoctorsBySpecialization(prediction.specialization);

    return res.json({
      success: true,
      specialization: prediction.specialization,
      confidence: prediction.confidence,
      doctors
    });
  } catch (error) {
    error.message = 'Could not get prediction from ML API. Make sure Flask is running on ML_API_URL.';
    return next(error);
  }
}

module.exports = { predict };
