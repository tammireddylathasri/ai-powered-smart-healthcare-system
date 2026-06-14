const express = require('express');
const multer = require('multer');
const { uploadReport } = require('../controllers/reportController');

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }
});

router.post('/', upload.single('report'), uploadReport);

module.exports = router;
