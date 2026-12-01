// server/middleware/asyncHandler.js
// Wraps async route handlers so any thrown error (including Mongoose
// CastError for malformed ids) reaches the central error handler instead
// of crashing the process.
module.exports = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
