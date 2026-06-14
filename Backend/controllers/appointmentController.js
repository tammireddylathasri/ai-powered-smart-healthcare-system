const { getDoctorById } = require('../models/doctorModel');
const {
  createAppointment,
  getAppointmentsByUser,
  cancelAppointment
} = require('../models/appointmentModel');

function isFutureDate(dateText) {
  const date = new Date(dateText);
  return !Number.isNaN(date.getTime()) && date.getTime() >= Date.now() - 60000;
}

async function bookAppointment(req, res, next) {
  try {
    const { doctor_id, appointment_date } = req.body;
    const doctorId = Number(doctor_id);

    if (!Number.isInteger(doctorId) || doctorId <= 0 || !appointment_date) {
      return res.status(400).json({ success: false, message: 'Doctor and appointment date are required' });
    }
    if (!isFutureDate(appointment_date)) {
      return res.status(400).json({ success: false, message: 'Appointment date must be in the future' });
    }

    const doctor = await getDoctorById(doctorId);
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });

    const appointmentId = await createAppointment({
      userId: req.user.id,
      doctorId,
      appointmentDate: appointment_date
    });

    return res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      appointment: {
        appointment_id: appointmentId,
        user_id: req.user.id,
        doctor_id: doctorId,
        appointment_date,
        status: 'Booked',
        ...doctor
      }
    });
  } catch (error) {
    return next(error);
  }
}

async function listAppointments(req, res, next) {
  try {
    const userId = Number(req.params.userId);
    if (userId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You can only view your own appointments' });
    }

    const appointments = await getAppointmentsByUser(userId);
    return res.json({ success: true, appointments });
  } catch (error) {
    return next(error);
  }
}

async function removeAppointment(req, res, next) {
  try {
    const appointmentId = Number(req.params.id);
    if (!Number.isInteger(appointmentId) || appointmentId <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid appointment id' });
    }

    const cancelled = await cancelAppointment(appointmentId, req.user.id);
    if (!cancelled) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    return res.json({ success: true, message: 'Appointment cancelled successfully' });
  } catch (error) {
    return next(error);
  }
}

module.exports = { bookAppointment, listAppointments, removeAppointment };
