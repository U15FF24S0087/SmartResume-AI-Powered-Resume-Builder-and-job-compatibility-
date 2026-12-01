// server/middleware/auth.js
// Verifies the JWT in the "Authorization: Bearer <token>" header
// and attaches the user document to req.user.
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
      return res
        .status(401)
        .json({ success: false, message: 'Not authorized, no token provided' });
    }

    const token = header.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: 'Not authorized, user no longer exists' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res
      .status(401)
      .json({ success: false, message: 'Not authorized, token failed' });
  }
};

// Restricts a route to admin users only (used by the admin dashboard later).
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  return res
    .status(403)
    .json({ success: false, message: 'Admin access required' });
};

module.exports = { protect, adminOnly };
