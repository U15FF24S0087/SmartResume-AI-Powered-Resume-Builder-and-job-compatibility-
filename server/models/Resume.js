// server/models/Resume.js
// One document per resume. userId references the owner so every query
// can be restricted to the logged-in user.
const mongoose = require('mongoose');

// Allowed section ids (order/visibility are stored per resume).
const SECTION_IDS = [
  'personal',
  'summary',
  'education',
  'technicalSkills',
  'projects',
  'internships',
  'workExperience',
  'certifications',
  'achievements',
];

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, trim: true, default: '' },
    institution: { type: String, trim: true, default: '' },
    specialization: { type: String, trim: true, default: '' },
    startYear: { type: String, trim: true, default: '' },
    endYear: { type: String, trim: true, default: '' },
    grade: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
  },
  { _id: true }
);

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, default: '' },
    category: {
      type: String,
      enum: ['language', 'framework', 'database', 'tool', 'other'],
      default: 'other',
    },
  },
  { _id: true }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, default: '' },
    techStack: { type: [String], default: [] },
    description: { type: String, trim: true, default: '' },
    githubUrl: { type: String, trim: true, default: '' },
    duration: { type: String, trim: true, default: '' },
  },
  { _id: true }
);

const internshipSchema = new mongoose.Schema(
  {
    company: { type: String, trim: true, default: '' },
    role: { type: String, trim: true, default: '' },
    startDate: { type: String, trim: true, default: '' },
    endDate: { type: String, trim: true, default: '' },
    responsibilities: { type: String, trim: true, default: '' },
    techStack: { type: [String], default: [] },
  },
  { _id: true }
);

const workExperienceSchema = new mongoose.Schema(
  {
    company: { type: String, trim: true, default: '' },
    jobTitle: { type: String, trim: true, default: '' },
    employmentType: {
      type: String,
      enum: ['full-time', 'part-time', 'contract', 'internship', 'freelance', ''],
      default: '',
    },
    startDate: { type: String, trim: true, default: '' },
    endDate: { type: String, trim: true, default: '' },
    current: { type: Boolean, default: false },
    responsibilities: { type: String, trim: true, default: '' },
    achievements: { type: [String], default: [] },
  },
  { _id: true }
);

const certificationSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, default: '' },
    organization: { type: String, trim: true, default: '' },
    issueDate: { type: String, trim: true, default: '' },
    credentialId: { type: String, trim: true, default: '' },
    credentialUrl: { type: String, trim: true, default: '' },
  },
  { _id: true }
);

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    date: { type: String, trim: true, default: '' },
  },
  { _id: true }
);

const personalDetailsSchema = new mongoose.Schema(
  {
    fullName: { type: String, trim: true, default: '' },
    email: { type: String, trim: true, lowercase: true, default: '' },
    phone: { type: String, trim: true, default: '' },
    location: { type: String, trim: true, default: '' },
    professionalTitle: { type: String, trim: true, default: '' },
    linkedin: { type: String, trim: true, default: '' },
    github: { type: String, trim: true, default: '' },
    portfolio: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Resume title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    status: {
      type: String,
      enum: ['draft', 'complete'],
      default: 'draft',
    },
    selectedTemplate: {
      type: String,
      enum: ['modern', 'professional', 'minimal', 'fresher', 'technical'],
      default: 'modern',
    },
    personalDetails: { type: personalDetailsSchema, default: () => ({}) },
    professionalSummary: { type: String, trim: true, default: '', maxlength: 3000 },
    education: { type: [educationSchema], default: [] },
    technicalSkills: { type: [skillSchema], default: [] },
    projects: { type: [projectSchema], default: [] },
    internships: { type: [internshipSchema], default: [] },
    workExperience: { type: [workExperienceSchema], default: [] },
    certifications: { type: [certificationSchema], default: [] },
    achievements: { type: [achievementSchema], default: [] },
    sectionOrder: {
      type: [String],
      default: () => [...SECTION_IDS],
      validate: {
        validator: (arr) =>
          Array.isArray(arr) &&
          arr.every((id) => SECTION_IDS.includes(id)) &&
          new Set(arr).size === arr.length,
        message: 'sectionOrder contains unknown or duplicate sections',
      },
    },
    hiddenSections: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) =>
          Array.isArray(arr) && arr.every((id) => SECTION_IDS.includes(id)),
        message: 'hiddenSections contains unknown sections',
      },
    },
  },
  { timestamps: true }
);

// Allow a generous number of entries per section, but not unbounded.
const MAX_ARRAY = 50;
['education', 'technicalSkills', 'projects', 'internships', 'workExperience', 'certifications', 'achievements'].forEach(
  (key) => {
    resumeSchema.path(key).validate({
      validator: (v) => !v || v.length <= MAX_ARRAY,
      message: `${key} cannot contain more than ${MAX_ARRAY} entries`,
    });
  }
);

module.exports = mongoose.model('Resume', resumeSchema);
module.exports.SECTION_IDS = SECTION_IDS;
