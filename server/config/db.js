// server/config/db.js
// Connects Express to MongoDB using Mongoose.
// It retries automatically, so the server survives a database that is still starting up.
const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error('MONGO_URI is not set. Check your .env file.');
    process.exit(1);
  }

  let attempts = 0;
  const maxAttempts = 10;

  while (attempts < maxAttempts) {
    try {
      const conn = await mongoose.connect(uri);
      console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
      return;
    } catch (err) {
      attempts += 1;
      console.error(
        `MongoDB connection attempt ${attempts}/${maxAttempts} failed: ${err.message}`
      );
      if (attempts < maxAttempts) {
        await new Promise((res) => setTimeout(res, 3000)); // wait 3s, try again
      }
    }
  }

  console.error('Could not connect to MongoDB. Is MongoDB running?');
  process.exit(1);
};

module.exports = connectDB;
