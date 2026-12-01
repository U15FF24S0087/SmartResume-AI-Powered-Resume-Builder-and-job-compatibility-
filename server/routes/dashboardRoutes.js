// server/routes/dashboardRoutes.js
const express = require('express');
const {
  getStats,
  getRecentResumes,
  getRecentAnalyses,
  createResume,
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Every dashboard route requires a valid JWT.
router.get('/stats', protect, getStats);
router.get('/recent-resumes', protect, getRecentResumes);
router.get('/recent-analyses', protect, getRecentAnalyses);
router.post('/create-resume', protect, createResume);

module.exports = router;
