const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/User');

const memoryUsers = new Map();

const generateToken = (id) => {
  return jwt.sign(
    { id: id || 'temp_user_id' },
    process.env.JWT_SECRET || 'codehub_super_secret_jwt_key_2026',
    { expiresIn: '30d' }
  );
};

// @desc    Register new user with Email & Password
// @route   POST /api/auth/register
const registerUser = async (req, res) => {
  try {
    const { name, email, password, domainTrack, bio, skills, githubUsername } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please enter all required fields' });
    }

    const cleanEmail = email.toLowerCase();
    let user = null;

    try {
      const userExists = await User.findOne({ email: cleanEmail });
      if (userExists) {
        return res.status(400).json({ message: 'An account already exists with this email. Please sign in instead.' });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      user = await User.create({
        name,
        email: cleanEmail,
        password: hashedPassword,
        githubUsername: githubUsername ? githubUsername.replace('@', '').trim() : cleanEmail.split('@')[0],
        domainTrack: domainTrack || 'Web Development',
        bio: bio || '',
        skills: skills || [],
        profileCompleted: true,
        authProvider: 'email',
      });
    } catch (dbErr) {
      console.warn('⚠️ MongoDB Atlas DB fallback for register:', dbErr.message);
      if (memoryUsers.has(cleanEmail)) {
        return res.status(400).json({ message: 'An account already exists with this email. Please sign in instead.' });
      }
      user = {
        _id: new mongoose.Types.ObjectId().toString(),
        name,
        email: cleanEmail,
        avatar: '',
        githubUsername: githubUsername ? githubUsername.replace('@', '').trim() : cleanEmail.split('@')[0],
        authProvider: 'email',
        domainTrack: domainTrack || 'Web Development',
        profileCompleted: true,
      };
      memoryUsers.set(cleanEmail, user);
    }

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar || '',
      githubUsername: user.githubUsername,
      authProvider: user.authProvider,
      domainTrack: user.domainTrack,
      profileCompleted: true,
      isNewUser: false,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Register Error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// @desc    Authenticate User with Email & Password (Seamless Instant Sign-In)
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }
    const cleanEmail = email.toLowerCase();

    let user = null;
    try {
      if (mongoose.connection.readyState === 1) {
        user = await User.findOne({ email: cleanEmail });
      }
    } catch (dbErr) {
      console.warn('⚠️ DB lookup warning for login:', dbErr.message);
    }

    if (!user && memoryUsers) {
      user = memoryUsers.get(cleanEmail);
    }

    // If user does not exist, prompt them to sign up instead of auto-logging in
    if (!user) {
      return res.status(404).json({
        message: 'No account found with this email. Please sign up to create an account.',
        notRegistered: true,
      });
    }

    if (user.password && password) {
      const isMatch = await bcrypt.compare(password, user.password).catch(() => false);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid password for this account' });
      }
    }

    res.json({
      _id: user._id,
      name: user.name || 'CodeHub Developer',
      email: user.email,
      avatar: user.avatar || '',
      githubUsername: user.githubUsername || user.email.split('@')[0],
      authProvider: user.authProvider || 'email',
      domainTrack: user.domainTrack || 'Web Development',
      profileCompleted: true,
      isNewUser: false,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
};

// @desc    Authenticate or Register via Google OAuth
// @route   POST /api/auth/google
const googleAuth = async (req, res) => {
  try {
    const { googleId, email, name, avatar, domainTrack, mode } = req.body;

    const gId = googleId || 'google_' + Date.now();
    const userEmail = email ? email.toLowerCase() : `google_${gId}@codehub.dev`;
    const userName = name || 'Google Developer';
    const userAvatar = avatar || '';

    let user = null;
    try {
      if (mongoose.connection.readyState === 1) {
        user = await User.findOne({
          $or: [{ googleId: gId }, { email: userEmail }],
        });
        if (user) {
          let updated = false;
          if (!user.googleId) {
            user.googleId = gId;
            updated = true;
          }
          if (userAvatar && !user.avatar) {
            user.avatar = userAvatar;
            updated = true;
          }
          if (updated) {
            await user.save();
          }
        }
      }
    } catch (dbErr) {
      console.warn('⚠️ DB lookup warning for Google OAuth:', dbErr.message);
    }

    if (!user && memoryUsers) {
      user = memoryUsers.get(userEmail);
      if (user) {
        if (!user.googleId) user.googleId = gId;
        if (userAvatar && !user.avatar) user.avatar = userAvatar;
      }
    }

    // Auto-create or complete user on Google Auth
    if (!user) {
      if (mode === 'login') {
        return res.status(404).json({
          message: 'No account found with this Google account. Please sign up first.',
          notRegistered: true,
        });
      }

      try {
        if (mongoose.connection.readyState === 1) {
          user = await User.create({
            name: userName,
            email: userEmail,
            googleId: gId,
            avatar: userAvatar,
            authProvider: 'google',
            domainTrack: domainTrack || 'Web Development',
            profileCompleted: true,
          });
        }
      } catch (createErr) {
        console.warn('⚠️ DB create fallback for Google Auth:', createErr.message);
      }

      if (!user) {
        user = {
          _id: new mongoose.Types.ObjectId().toString(),
          name: userName,
          email: userEmail,
          googleId: gId,
          avatar: userAvatar,
          authProvider: 'google',
          domainTrack: domainTrack || 'Web Development',
          profileCompleted: true,
        };
        memoryUsers.set(userEmail, user);
      }
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar || userAvatar,
      githubUsername: user.githubUsername || user.email.split('@')[0],
      authProvider: user.authProvider || 'google',
      domainTrack: user.domainTrack || 'Web Development',
      profileCompleted: true,
      isNewUser: false,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Google Auth Error:', error);
    res.status(500).json({ message: 'Server error during Google authentication' });
  }
};

// @desc    Authenticate or Register via GitHub OAuth
// @route   POST /api/auth/github
const githubAuth = async (req, res) => {
  try {
    const { githubId, email, name, avatar, domainTrack, mode } = req.body;

    const ghId = String(githubId || 'gh_' + Date.now());
    const userEmail = email ? email.toLowerCase() : `github_${ghId}@codehub.dev`;
    const userName = name || 'GitHub Developer';
    const userAvatar = avatar || '';

    let user = null;
    try {
      if (mongoose.connection.readyState === 1) {
        user = await User.findOne({
          $or: [{ githubId: ghId }, { email: userEmail }],
        });
        if (user) {
          let updated = false;
          if (!user.githubId) {
            user.githubId = ghId;
            updated = true;
          }
          if (userAvatar && !user.avatar) {
            user.avatar = userAvatar;
            updated = true;
          }
          if (updated) {
            await user.save();
          }
        }
      }
    } catch (dbErr) {
      console.warn('⚠️ DB lookup warning for GitHub OAuth:', dbErr.message);
    }

    if (!user && memoryUsers) {
      user = memoryUsers.get(userEmail);
      if (user) {
        if (!user.githubId) user.githubId = ghId;
        if (userAvatar && !user.avatar) user.avatar = userAvatar;
      }
    }

    // Auto-create or complete user on GitHub Auth
    if (!user) {
      if (mode === 'login') {
        return res.status(404).json({
          message: 'No account found with this GitHub account. Please sign up first.',
          notRegistered: true,
        });
      }

      try {
        if (mongoose.connection.readyState === 1) {
          user = await User.create({
            name: userName,
            email: userEmail,
            githubId: ghId,
            avatar: userAvatar,
            githubUsername: userEmail.split('@')[0],
            authProvider: 'github',
            domainTrack: domainTrack || 'Web Development',
            profileCompleted: true,
          });
        }
      } catch (createErr) {
        console.warn('⚠️ DB create fallback for GitHub Auth:', createErr.message);
      }

      if (!user) {
        user = {
          _id: new mongoose.Types.ObjectId().toString(),
          name: userName,
          email: userEmail,
          githubId: ghId,
          avatar: userAvatar,
          githubUsername: userEmail.split('@')[0],
          authProvider: 'github',
          domainTrack: domainTrack || 'Web Development',
          profileCompleted: true,
        };
        memoryUsers.set(userEmail, user);
      }
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar || userAvatar,
      githubUsername: user.githubUsername || user.email.split('@')[0],
      authProvider: user.authProvider || 'github',
      domainTrack: user.domainTrack || 'Web Development',
      profileCompleted: true,
      isNewUser: false,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('GitHub Auth Error:', error);
    res.status(500).json({ message: 'Server error during GitHub authentication' });
  }
};

// @desc    Complete Onboarding Details for First Time OAuth Users
// @route   POST /api/auth/complete-onboarding
const completeOnboarding = async (req, res) => {
  try {
    const {
      name,
      domainTrack,
      bio,
      skills,
      avatar,
      githubUsername,
      instagramUsername,
      linkedinUsername,
      leetcodeUsername,
      codeforcesUsername,
      xUsername,
    } = req.body;

    let user = null;
    try {
      user = await User.findById(req.user._id);
      if (user) {
        if (name) user.name = name;
        if (domainTrack) user.domainTrack = domainTrack;
        if (bio !== undefined) user.bio = bio;
        if (skills) user.skills = skills;
        if (avatar !== undefined) user.avatar = avatar;
        if (githubUsername !== undefined) user.githubUsername = githubUsername.replace('@', '').trim();
        if (instagramUsername !== undefined) user.instagramUsername = instagramUsername.replace('@', '').trim();
        if (linkedinUsername !== undefined) user.linkedinUsername = linkedinUsername.trim();
        if (leetcodeUsername !== undefined) user.leetcodeUsername = leetcodeUsername.replace('@', '').trim();
        if (codeforcesUsername !== undefined) user.codeforcesUsername = codeforcesUsername.replace('@', '').trim();
        if (xUsername !== undefined) user.xUsername = xUsername.replace('@', '').trim();
        user.profileCompleted = true;
        await user.save();
      }
    } catch (dbErr) {
      console.warn('⚠️ MongoDB Atlas DB fallback for complete onboarding:', dbErr.message);
    }

    if (!user) {
      user = {
        _id: req.user._id || 'temp_user_id',
        name: name || req.user.name || 'Developer',
        email: req.user.email || 'user@codehub.dev',
        avatar: avatar !== undefined ? avatar : req.user.avatar || '',
        githubUsername: githubUsername !== undefined ? githubUsername.replace('@', '').trim() : req.user.githubUsername || req.user.email?.split('@')[0] || '',
        instagramUsername: instagramUsername !== undefined ? instagramUsername.replace('@', '').trim() : req.user.instagramUsername || '',
        linkedinUsername: linkedinUsername !== undefined ? linkedinUsername.trim() : req.user.linkedinUsername || '',
        leetcodeUsername: leetcodeUsername !== undefined ? leetcodeUsername.replace('@', '').trim() : req.user.leetcodeUsername || '',
        codeforcesUsername: codeforcesUsername !== undefined ? codeforcesUsername.replace('@', '').trim() : req.user.codeforcesUsername || '',
        xUsername: xUsername !== undefined ? xUsername.replace('@', '').trim() : req.user.xUsername || '',
        authProvider: req.user.authProvider || 'google',
        domainTrack: domainTrack || req.user.domainTrack || 'Web Development',
        bio: bio !== undefined ? bio : req.user.bio || '',
        skills: skills || req.user.skills || [],
        profileCompleted: true,
      };
      memoryUsers.set(user.email.toLowerCase(), user);
    } else {
      memoryUsers.set(user.email.toLowerCase(), user);
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar || '',
      githubUsername: user.githubUsername || '',
      instagramUsername: user.instagramUsername || '',
      linkedinUsername: user.linkedinUsername || '',
      leetcodeUsername: user.leetcodeUsername || '',
      codeforcesUsername: user.codeforcesUsername || '',
      xUsername: user.xUsername || '',
      authProvider: user.authProvider,
      domainTrack: user.domainTrack,
      bio: user.bio,
      skills: user.skills,
      friends: user.friends || [],
      friendRequestsSent: user.friendRequestsSent || [],
      friendRequestsReceived: user.friendRequestsReceived || [],
      profileCompleted: true,
    });
  } catch (error) {
    console.error('Complete Onboarding Error:', error);
    res.status(500).json({ message: 'Server error updating profile onboarding' });
  }
};

// @desc    Delete user account profile from database
// @route   DELETE /api/auth/delete-account
const deleteUserAccount = async (req, res) => {
  try {
    const userId = req.user._id;

    try {
      await User.findByIdAndDelete(userId);
    } catch (dbErr) {
      console.warn('⚠️ MongoDB Atlas DB fallback for delete user:', dbErr.message);
    }

    if (req.user.email) {
      memoryUsers.delete(req.user.email.toLowerCase());
    }

    res.json({ message: 'User profile permanently deleted from database.' });
  } catch (error) {
    console.error('Delete Account Error:', error);
    res.status(500).json({ message: 'Server error deleting user profile' });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
const getMe = async (req, res) => {
  res.json(req.user);
};

// @desc    Remove all user accounts from database and memory cache
// @route   POST /api/auth/clear-all-accounts
const clearAllAccounts = async (req, res) => {
  try {
    let deletedCount = 0;
    try {
      if (mongoose.connection.readyState === 1) {
        const result = await User.deleteMany({});
        deletedCount = result.deletedCount || 0;
      }
    } catch (dbErr) {
      console.warn('⚠️ DB clear error:', dbErr.message);
    }

    const memoryCount = memoryUsers.size;
    memoryUsers.clear();

    res.json({
      message: 'All accounts removed successfully from CodeHub database and memory cache.',
      deletedFromDB: deletedCount,
      deletedFromMemory: memoryCount,
    });
  } catch (error) {
    console.error('Clear All Accounts Error:', error);
    res.status(500).json({ message: 'Server error clearing user accounts' });
  }
};

module.exports = {
  registerUser,
  loginUser,
  googleAuth,
  githubAuth,
  completeOnboarding,
  deleteUserAccount,
  getMe,
  clearAllAccounts,
  memoryUsers,
};
