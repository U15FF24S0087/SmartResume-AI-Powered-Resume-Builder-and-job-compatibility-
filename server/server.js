// server/server.js
// SmartResume backend entry point.
// Stage 1: Express setup, security middleware, MongoDB connection, health route.

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const connectDB = require('./config/db');
const healthRoutes = require('./routes/health');
const authRoutes = require('./routes/authRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const resumeRoutes = require('./routes/resumeRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// ---------- Security & parsing middleware ----------
app.use(helmet()); // sets secure HTTP headers
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' })); // parse JSON bodies (resume data can be large)
app.use(morgan('dev')); // log requests to the console

// Basic rate limiting: 200 requests per 15 minutes per IP.
// More specific (stricter) limits will be added to auth routes in Stage 2.
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  message: { success: false, message: 'Too many requests, please try again later.' },
});
app.use('/api', limiter);

// ---------- Routes ----------
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Welcome to the SmartResume API' });
});
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/resumes', resumeRoutes);

// 404 handler for unknown API routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Central error handler (must be last)
app.use(errorHandler);

// ---------- Start server ----------
const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB(); // connect to MongoDB first, retrying if needed
  app.listen(PORT, () => {
    console.log(`SmartResume API listening on http://localhost:${PORT}`);
  });
};

start();
