const { pool } = require('../database');

async function createAppointment({ userId, doctorId, appointmentDate }) {
  const [result] = await pool.execute(
    'INSERT INTO Appointments (user_id, doctor_id, appointment_date, status) VALUES (?, ?, ?, ?)',
    [userId, doctorId, appointmentDate, 'Booked']
  );
  return result.insertId;
}

async function getAppointmentsByUser(userId) {
  const [rows] = await pool.execute(
    `SELECT a.appointment_id, a.user_id, a.doctor_id, a.appointment_date, a.status,
            d.doctor_name, d.specialization, d.availability, d.hospital, d.city, d.phone
     FROM Appointments a
     JOIN Doctors d ON d.doctor_id = a.doctor_id
     WHERE a.user_id = ?
     ORDER BY a.appointment_date DESC`,
    [userId]
  );
  return rows;
}

async function cancelAppointment(appointmentId, userId) {
  const [result] = await pool.execute(
    `UPDATE Appointments
     SET status = 'Cancelled'
     WHERE appointment_id = ? AND user_id = ?`,
    [appointmentId, userId]
  );
  return result.affectedRows > 0;
}

module.exports = { createAppointment, getAppointmentsByUser, cancelAppointment };
