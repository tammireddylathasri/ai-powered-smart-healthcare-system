const { pool } = require('../database');

async function getDoctorsBySpecialization(specialization) {
  const [rows] = await pool.execute(
    `SELECT doctor_id, doctor_name, specialization, availability, experience, hospital, rating, city, phone
     FROM Doctors
     WHERE specialization = ?
     ORDER BY rating DESC, experience DESC`,
    [specialization]
  );
  return rows;
}

async function getAllDoctors() {
  const [rows] = await pool.execute(
    `SELECT doctor_id, doctor_name, specialization, availability, experience, hospital, rating, city, phone
     FROM Doctors
     ORDER BY specialization ASC, rating DESC`
  );
  return rows;
}

async function getDoctorById(doctorId) {
  const [rows] = await pool.execute(
    `SELECT doctor_id, doctor_name, specialization, availability, experience, hospital, rating, city, phone
     FROM Doctors
     WHERE doctor_id = ?`,
    [doctorId]
  );
  return rows[0];
}

module.exports = { getDoctorsBySpecialization, getAllDoctors, getDoctorById };
