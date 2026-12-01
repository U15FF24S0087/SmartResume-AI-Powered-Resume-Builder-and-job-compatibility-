// server/controllers/dashboardController.js
// Every query below is filtered by req.user._id, so a user can
// only ever see their own resumes, analyses and statistics.
const Resume = require('../models/Resume');
const ResumeAnalysis = require('../models/ResumeAnalysis');

// @route GET /api/dashboard/stats
exports.getStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const [totalResumes, totalAnalyses, latestResume, latestAnalysis] =
      await Promise.all([
        Resume.countDocuments({ userId }),
        ResumeAnalysis.countDocuments({ userId }),
        Resume.findOne({ userId }).sort({ updatedAt: -1 }).lean(),
        ResumeAnalysis.findOne({ userId }).sort({ createdAt: -1 }).lean(),
      ]);

    // "Recent activity" = the most recent thing that happened, and when.
    const candidates = [
      { type: 'Created account', at: req.user.createdAt },
      latestResume && { type: 'Updated a resume', at: latestResume.updatedAt },
      latestAnalysis && { type: 'Ran a job-match analysis', at: latestAnalysis.createdAt },
    ].filter(Boolean);

    const lastActivity = candidates.reduce(
      (a, b) => (new Date(b.at) > new Date(a.at) ? b : a),
      candidates[0]
    );

    res.json({
      success: true,
      stats: {
        totalResumes,
        totalAnalyses,
        lastActivity: {
          type: lastActivity.type,
          at: lastActivity.at,
        },
        accountCreatedAt: req.user.createdAt,
      },
    });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ success: false, message: 'Could not load statistics' });
  }
};

// @route GET /api/dashboard/recent-resumes
exports.getRecentResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id })
      .sort({ updatedAt: -1 })
      .limit(5)
      .select('title status createdAt updatedAt')
      .lean();

    res.json({ success: true, resumes });
  } catch (err) {
    console.error('Recent resumes error:', err);
    res.status(500).json({ success: false, message: 'Could not load recent resumes' });
  }
};

// @route GET /api/dashboard/recent-analyses
exports.getRecentAnalyses = async (req, res) => {
  try {
    const analyses = await ResumeAnalysis.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('resumeId', 'title')
      .lean();

    res.json({ success: true, analyses });
  } catch (err) {
    console.error('Recent analyses error:', err);
    res.status(500).json({ success: false, message: 'Could not load analysis history' });
  }
};

// @route POST /api/dashboard/create-resume
exports.createResume = async (req, res) => {
  try {
    // Number the new resume so titles stay useful: "My Resume 1", "My Resume 2"...
    const count = await Resume.countDocuments({ userId: req.user._id });

    const resume = await Resume.create({
      userId: req.user._id,
      title: req.body.title || `My Resume ${count + 1}`,
      personalDetails: {
        fullName: req.user.name,
        email: req.user.email,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Resume created',
      resume: {
        id: resume._id,
        title: resume.title,
        status: resume.status,
        createdAt: resume.createdAt,
      },
    });
  } catch (err) {
    console.error('Create resume error:', err);
    res.status(500).json({ success: false, message: 'Could not create resume' });
  }
};
