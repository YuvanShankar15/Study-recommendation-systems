const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

console.log("Loading timetable routes...");
const timetableRoutes = require('./routes/timetable.routes');
console.log("Timetable routes loaded.");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: 'http://localhost:5173', // Vite dev server
  credentials: true
}));
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

console.log("Loading API routes...");
const apiRoutes = require('./routes/api.routes');
console.log("API routes loaded.");

// Routes
app.use('/api/timetable', timetableRoutes);
app.use('/api', apiRoutes);

// Base route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to EngiBrain AI Backend API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error', error: err.message });
});

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on("listening", () => {
  console.log("✅ Express is actually listening");
});

server.on("error", (err) => {
  console.error("❌ Listen error:", err);
});
