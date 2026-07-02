const fs = require('fs');
const path = require('path');
const { extractTimetableData } = require('../services/ocrService');

const analyzeTimetable = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No timetable file uploaded.' });
    }

    const filePath = req.file.path;
    const mimeType = req.file.mimetype;

    // Call OCR Service
    const aiData = await extractTimetableData(filePath, mimeType);

    // Clean up the uploaded file after processing
    fs.unlink(filePath, (err) => {
      if (err) console.error("Failed to delete temp file:", err);
    });

    res.json({
      success: true,
      message: 'Timetable analyzed successfully',
      data: aiData
    });

  } catch (error) {
    console.error("Timetable Controller Error:", error);
    
    // Attempt cleanup on error
    if (req.file && req.file.path) {
      fs.unlink(req.file.path, () => {});
    }

    res.status(500).json({ 
      success: false, 
      message: 'Error analyzing timetable', 
      error: error.message 
    });
  }
};

module.exports = {
  analyzeTimetable
};
