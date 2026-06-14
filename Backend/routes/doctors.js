const express = require('express');
const {
  listDoctors,
  doctorsBySpecialization
} = require('../controllers/doctorController');

const router = express.Router();

router.get('/', listDoctors);
router.get('/:specialization', doctorsBySpecialization);

module.exports = router;
