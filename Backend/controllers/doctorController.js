const {
  getAllDoctors,
  getDoctorsBySpecialization
} = require('../models/doctorModel');

async function listDoctors(req, res, next) {
  try {
    const doctors = await getAllDoctors();
    return res.json({ success: true, doctors });
  } catch (error) {
    return next(error);
  }
}

async function doctorsBySpecialization(req, res, next) {
  try {
    const specialization = decodeURIComponent(req.params.specialization || '').trim();
    if (!specialization) {
      return res.status(400).json({ success: false, message: 'Specialization is required' });
    }

    const doctors = await getDoctorsBySpecialization(specialization);
    return res.json({ success: true, doctors });
  } catch (error) {
    return next(error);
  }
}

module.exports = { listDoctors, doctorsBySpecialization };
