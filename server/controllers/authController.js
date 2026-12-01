// server/controllers/authController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

const cleanUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt,
});

// @route POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // ---- validation ----
    const errors = [];
    if (!name || name.trim().length < 2)
      errors.push('Full name is required (at least 2 characters)');
    if (!email || !/^\S+@\S+\.\S+$/.test(email))
      errors.push('A valid email address is required');
    if (!password || password.length < 8)
      errors.push('Password must be at least 8 characters');
    if (/[ ]/.test(password || ''))
      errors.push('Password cannot contain spaces');

    if (errors.length > 0) {
      return res
        .status(400)
        .json({ success: false, message: errors.join('. ') });
    }

    // ---- duplicate email check ----
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res
        .status(409)
        .json({ success: false, message: 'An account with this email already exists' });
    }

    // ---- hash password & create user ----
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase(),
      password: hashed,
    });

    const token = signToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      token,
      user: cleanUser(user),
    });
  } catch (err) {
    console.error('Register error:', err);
    res
      .status(500)
      .json({ success: false, message: 'Server error during registration' });
  }
};

// @route POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    // Same message for "no user" and "wrong password" so attackers
    // cannot probe which emails are registered.
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = signToken(user._id);

    res.json({
      success: true,
      message: 'Logged in successfully',
      token,
      user: cleanUser(user),
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
};

// @route GET /api/auth/me
exports.getMe = async (req, res) => {
  res.json({ success: true, user: cleanUser(req.user) });
};
