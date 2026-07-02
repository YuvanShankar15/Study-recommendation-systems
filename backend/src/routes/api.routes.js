const express = require('express');
const router = express.Router();

// GET /api/resources/:subject
router.get('/resources/:subject', (req, res) => {
  const subject = req.params.subject;
  // This would ideally fetch from a database. For now, return a mock response.
  res.json({
    success: true,
    data: {
      subjectCode: subject,
      textbooks: [`Textbook for ${subject}`],
      youtube: [`YouTube playlist for ${subject}`],
      notes: [`Lecture notes for ${subject}`]
    }
  });
});

// GET /api/analytics
router.get('/analytics', (req, res) => {
  // This would aggregate analytics across all user timetables
  res.json({
    success: true,
    data: {
      weeklyStudyHours: 24,
      studyHealthScore: 82,
      stressPrediction: "Moderate",
      credits: 15
    }
  });
});

// POST /api/chat
router.post('/chat', (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ success: false, message: "Message is required" });
  }

  // Normally this would query an LLM
  res.json({
    success: true,
    data: {
      reply: `I received your query: "${message}". I'm your Learnify AI Assistant. How can I help further?`
    }
  });
});

module.exports = router;
