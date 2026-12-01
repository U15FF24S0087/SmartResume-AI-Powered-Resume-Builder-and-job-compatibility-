// server/routes/resumeRoutes.js
const express = require('express');
const wrap = require('../middleware/asyncHandler');
const {
  createResume,
  listResumes,
  getResume,
  updateResume,
  deleteResume,
  updateSections,
  updateTemplate,
  duplicateResume,
} = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All resume routes require a valid JWT, and every handler is wrapped
// so unexpected errors never crash the process.
router.post('/', protect, wrap(createResume));
router.get('/', protect, wrap(listResumes));
router.get('/:id', protect, wrap(getResume));
router.put('/:id', protect, wrap(updateResume));
router.delete('/:id', protect, wrap(deleteResume));
router.patch('/:id/sections', protect, wrap(updateSections));
router.patch('/:id/template', protect, wrap(updateTemplate));
router.post('/:id/duplicate', protect, wrap(duplicateResume));

module.exports = router;
