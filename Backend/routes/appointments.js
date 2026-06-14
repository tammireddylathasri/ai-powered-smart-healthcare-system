const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  bookAppointment,
  listAppointments,
  removeAppointment
} = require('../controllers/appointmentController');

const router = express.Router();

router.post('/', authMiddleware, bookAppointment);
router.get('/:userId', authMiddleware, listAppointments);
router.delete('/:id', authMiddleware, removeAppointment);

module.exports = router;
