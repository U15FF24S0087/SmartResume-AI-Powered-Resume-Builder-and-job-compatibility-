// server/controllers/resumeController.js
// Full resume CRUD. Every query filters on req.user._id so a user
// can never read or modify another user's resume.
const Resume = require('../models/Resume');
const { SECTION_IDS } = require('../models/Resume');
const mongoose = require('mongoose');

// A malformed :id gets a clean 400 instead of a CastError crash.
const validId = (id) => mongoose.isValidObjectId(id);

// Fields a client is allowed to send on create/update.
const EDITABLE_FIELDS = [
  'title',
  'status',
  'selectedTemplate',
  'personalDetails',
  'professionalSummary',
  'education',
  'technicalSkills',
  'projects',
  'internships',
  'workExperience',
  'certifications',
  'achievements',
  'sectionOrder',
  'hiddenSections',
];

function pickEditable(body) {
  const out = {};
  for (const key of EDITABLE_FIELDS) {
    if (body && Object.prototype.hasOwnProperty.call(body, key)) {
      out[key] = body[key];
    }
  }
  // Never let the client change ownership
  delete out.userId;
  return out;
}

// POST /api/resumes
exports.createResume = async (req, res) => {
  try {
    const count = await Resume.countDocuments({ userId: req.user._id });

    const data = pickEditable(req.body);
    const resume = await Resume.create({
      userId: req.user._id,
      title: data.title || `My Resume ${count + 1}`,
      selectedTemplate: data.selectedTemplate || 'modern',
      personalDetails: {
        fullName: data.personalDetails?.fullName || req.user.name,
        email: data.personalDetails?.email || req.user.email,
        ...(data.personalDetails || {}),
      },
    });

    res.status(201).json({ success: true, resume });
  } catch (err) {
    console.error('Create resume error:', err);
    res.status(500).json({ success: false, message: 'Could not create resume' });
  }
};

// GET /api/resumes
exports.listResumes = async (req, res) => {
  const resumes = await Resume.find({ userId: req.user._id })
    .sort({ updatedAt: -1 })
    .select('title status selectedTemplate createdAt updatedAt')
    .lean();
  res.json({ success: true, resumes });
};

// GET /api/resumes/:id
exports.getResume = async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid resume id' });
  const resume = await Resume.findOne({
    _id: req.params.id,
    userId: req.user._id,
  }).lean();

  if (!resume) {
    return res.status(404).json({ success: false, message: 'Resume not found' });
  }

  res.json({ success: true, resume });
};

// PUT /api/resumes/:id – full update (used by the builder's autosave)
exports.updateResume = async (req, res) => {
  try {
    const data = pickEditable(req.body);

    // validate section arrays against known ids
    if (data.sectionOrder) {
      const valid =
        Array.isArray(data.sectionOrder) &&
        data.sectionOrder.every((id) => SECTION_IDS.includes(id)) &&
        new Set(data.sectionOrder).size === data.sectionOrder.length;
      if (!valid) {
        return res
          .status(400)
          .json({ success: false, message: 'sectionOrder contains unknown or duplicate sections' });
      }
    }
    if (
      data.hiddenSections &&
      (!Array.isArray(data.hiddenSections) ||
        !data.hiddenSections.every((id) => SECTION_IDS.includes(id)))
    ) {
      return res
        .status(400)
        .json({ success: false, message: 'hiddenSections contains unknown sections' });
    }

    // findOneAndUpdate keeps ownership in the query itself, so even a
    // malicious id from another user simply resolves to "not found".
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { $set: data },
      { new: true, runValidators: true }
    );

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    res.json({ success: true, resume });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid resume id' });
    }
    console.error('Update resume error:', err);
    res.status(500).json({ success: false, message: 'Could not update resume' });
  }
};

// DELETE /api/resumes/:id
exports.deleteResume = async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid resume id' });
  const resume = await Resume.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!resume) {
    return res.status(404).json({ success: false, message: 'Resume not found' });
  }

  // Also remove dependent analyses so the dashboard history stays clean.
  const ResumeAnalysis = require('../models/ResumeAnalysis');
  await ResumeAnalysis.deleteMany({ resumeId: resume._id });

  res.json({ success: true, message: 'Resume deleted', id: req.params.id });
};

// PATCH /api/resumes/:id/sections – update order + visibility only
exports.updateSections = async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid resume id' });
  try {
    const { sectionOrder, hiddenSections } = req.body;

    if (
      !Array.isArray(sectionOrder) ||
      sectionOrder.some((id) => !SECTION_IDS.includes(id)) ||
      new Set(sectionOrder).size !== sectionOrder.length
    ) {
      return res
        .status(400)
        .json({ success: false, message: 'sectionOrder is invalid' });
    }

    const hidden = Array.isArray(hiddenSections)
      ? hiddenSections.filter((id) => SECTION_IDS.includes(id))
      : [];

    // 'personal' must always be visible
    const finalHidden = hidden.filter((id) => id !== 'personal');

    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { sectionOrder, hiddenSections: finalHidden },
      { new: true, runValidators: true }
    );

    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }

    res.json({ success: true, sectionOrder, hiddenSections: finalHidden });
  } catch (err) {
    console.error('Update sections error:', err);
    res.status(500).json({ success: false, message: 'Could not update sections' });
  }
};

// PATCH /api/resumes/:id/template
exports.updateTemplate = async (req, res) => {
  const allowed = ['modern', 'professional', 'minimal', 'fresher', 'technical'];
  const { template } = req.body;

  if (!allowed.includes(template)) {
    return res
      .status(400)
      .json({ success: false, message: 'Unknown template' });
  }

  const resume = await Resume.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { selectedTemplate: template },
    { new: true }
  );

  if (!resume) {
    return res.status(404).json({ success: false, message: 'Resume not found' });
  }

  res.json({ success: true, selectedTemplate: resume.selectedTemplate });
};

// POST /api/resumes/:id/duplicate
exports.duplicateResume = async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid resume id' });
  const original = await Resume.findOne({
    _id: req.params.id,
    userId: req.user._id,
  }).lean();

  if (!original) {
    return res.status(404).json({ success: false, message: 'Resume not found' });
  }

  const { _id, userId, createdAt, updatedAt, __v, ...copy } = original;
  copy.title = `${original.title} (Copy)`.slice(0, 120);

  const duplicate = await Resume.create({ ...copy, userId: req.user._id });

  res.status(201).json({ success: true, resume: duplicate });
};
