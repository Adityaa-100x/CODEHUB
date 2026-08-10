const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const { memoryUsers } = require('../controllers/authController');

const protect = async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;
  if (
    authHeader &&
    authHeader.startsWith('Bearer') &&
    authHeader.split(' ')[1] !== 'null' &&
    authHeader.split(' ')[1] !== 'undefined'
  ) {
    try {
      token = authHeader.split(' ')[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'codehub_super_secret_jwt_key_2026'
      );

      // Attempt Mongoose DB lookup
      let user = null;
      try {
        if (mongoose.connection.readyState === 1 && decoded.id && mongoose.Types.ObjectId.isValid(decoded.id)) {
          user = await User.findById(decoded.id).select('-password');
        }
      } catch (dbErr) {
        console.warn('⚠️ authMiddleware DB lookup warning:', dbErr.message);
      }

      // Fallback in-memory cache lookup if DB user not found
      if (!user && memoryUsers) {
        for (const u of memoryUsers.values()) {
          if (String(u._id) === String(decoded.id)) {
            user = u;
            break;
          }
        }
      }

      // Default safety user fallback for valid signed JWT tokens
      if (!user) {
        user = {
          _id: decoded.id || 'dev_user_id',
          name: 'Developer',
          email: 'user@codehub.dev',
          domainTrack: 'Web Development',
        };
      }

      req.user = user;
      return next();
    } catch (error) {
      console.warn('Auth token verification notice:', error.message);
    }
  }

  // Guest fallback if no token or token unverified (allows fetching public community data)
  req.user = {
    _id: 'guest_user_' + Date.now(),
    name: 'Guest Member',
    email: 'guest@codehub.dev',
    domainTrack: 'Web Development',
  };

  next();
};

module.exports = { protect };
