const axios = require('axios');

async function predictSpecialization(symptoms) {
  const mlApiUrl = process.env.ML_API_URL || 'http://localhost:8000/predict';
  const { data } = await axios.post(mlApiUrl, { symptoms }, { timeout: 15000 });
  return data;
}

module.exports = { predictSpecialization };
