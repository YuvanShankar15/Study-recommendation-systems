const express = require('express');
const multer = require('multer');
const { analyzeTimetable } = require('../controllers/timetable.controller');

const router = express.Router();

// Temporary storage for uploaded files before sending to Gemini
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

router.post('/analyze', upload.single('timetable'), analyzeTimetable);

module.exports = router;
