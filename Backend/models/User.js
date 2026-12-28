const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: function () {
        return this.authProvider === 'email';
      },
    },
    avatar: {
      type: String,
      default: '',
    },
    authProvider: {
      type: String,
      enum: ['email', 'google', 'github'],
      default: 'email',
    },
    googleId: {
      type: String,
      default: null,
    },
    githubId: {
      type: String,
      default: null,
    },
    githubUsername: {
      type: String,
      default: '',
      trim: true,
    },
    instagramUsername: {
      type: String,
      default: '',
      trim: true,
    },
    linkedinUsername: {
      type: String,
      default: '',
      trim: true,
    },
    leetcodeUsername: {
      type: String,
      default: '',
      trim: true,
    },
    codeforcesUsername: {
      type: String,
      default: '',
      trim: true,
    },
    xUsername: {
      type: String,
      default: '',
      trim: true,
    },
    friends: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    friendRequestsSent: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    friendRequestsReceived: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    domainTrack: {
      type: String,
      enum: [
        'Web Development',
        'AI & ML',
        'App Dev',
        'IoT & Hardware',
        'Cybersecurity',
        'Open Source',
      ],
      default: 'Web Development',
    },
    bio: {
      type: String,
      default: '',
    },
    skills: {
      type: [String],
      default: [],
    },
    profileCompleted: {
      type: Boolean,
      default: false,
    },
    reputation: {
      type: Number,
      default: 100,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('User', userSchema);
