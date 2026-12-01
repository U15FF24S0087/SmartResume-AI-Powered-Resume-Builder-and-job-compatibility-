// One-off cleanup script: removes test users and their data.
// Run with: node scripts/cleanupTestUsers.js
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Resume = require('../models/Resume');
const ResumeAnalysis = require('../models/ResumeAnalysis');

const TEST_EMAILS = [
  'test1@smartresume.dev',
  'alice@smartresume.dev',
  'builder@smartresume.dev',
  'second@smartresume.dev',
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const users = await User.find({ email: { $in: TEST_EMAILS } }).select('_id');
  const ids = users.map((u) => u._id);
  if (ids.length > 0) {
    await Resume.deleteMany({ userId: { $in: ids } });
    await ResumeAnalysis.deleteMany({ userId: { $in: ids } });
  }
  await User.deleteMany({ email: { $in: TEST_EMAILS } });
  console.log('Cleaned test users. Remaining users:', await User.countDocuments());
  console.log('Remaining resumes:', await Resume.countDocuments());
  await mongoose.disconnect();
  process.exit(0);
})();
