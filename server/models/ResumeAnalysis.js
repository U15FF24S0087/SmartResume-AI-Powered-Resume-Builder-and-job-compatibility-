// server/models/ResumeAnalysis.js
// Stores the result of a resume-vs-job-description analysis.
// The ATS analyzer (later stage) will create these documents;
// the dashboard reads them to show history and statistics.
const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resume',
      required: true,
      index: true,
    },
    jobTitle: { type: String, trim: true, default: 'Untitled Role' },
    jobDescription: { type: String, default: '' },
    compatibilityScore: { type: Number, min: 0, max: 100, default: 0 },
    matchedSkills: { type: [String], default: [] },
    missingSkills: { type: [String], default: [] },
    suggestions: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ResumeAnalysis', analysisSchema);
