const mongoose = require('mongoose');
const User = require('../models/User');
const Message = require('../models/Message');

// Helper to check if string ID matches ObjectId or string comparison
const idsEqual = (id1, id2) => String(id1) === String(id2);

// Robust Social Handle Sanitizer
const sanitizeSocialHandle = (input, platform) => {
  if (!input || typeof input !== 'string') return '';
  let str = input.trim();

  if (platform === 'github') {
    str = str.replace(/^https?:\/\/(www\.)?github\.com\//i, '');
  } else if (platform === 'instagram') {
    str = str.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '');
  } else if (platform === 'linkedin') {
    str = str.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//i, '');
    str = str.replace(/^https?:\/\/(www\.)?linkedin\.com\//i, '');
  } else if (platform === 'leetcode') {
    str = str.replace(/^https?:\/\/(www\.)?leetcode\.com\/u\//i, '');
    str = str.replace(/^https?:\/\/(www\.)?leetcode\.com\//i, '');
  } else if (platform === 'codeforces') {
    str = str.replace(/^https?:\/\/(www\.)?codeforces\.com\/profile\//i, '');
    str = str.replace(/^https?:\/\/(www\.)?codeforces\.com\//i, '');
  } else if (platform === 'x') {
    str = str.replace(/^https?:\/\/(www\.)?x\.com\//i, '');
    str = str.replace(/^https?:\/\/(www\.)?twitter\.com\//i, '');
  }

  // Remove leading @ and trailing slashes/queries
  str = str.replace(/^@/, '').split('/')[0].split('?')[0].trim();
  return str;
};

// Memory fallback store for messaging if MongoDB Atlas is disconnected during dev
const memoryMessages = [];

// @desc    Get all community users with relationship status & mutual friends count
// @route   GET /api/users
// @access  Private
const getAllUsers = async (req, res) => {
  try {
    const currentUserId = req.user?._id || req.user?.id || 'guest_user';

    // Refresh current logged in user from DB safely
    let currentUser = null;
    try {
      if (mongoose.connection.readyState === 1 && String(currentUserId).length === 24) {
        currentUser = await User.findById(currentUserId).lean();
      }
    } catch (err) {
      currentUser = req.user;
    }
    if (!currentUser) currentUser = req.user || {};

    const myFriendsList = (currentUser?.friends || []).map((id) => String(id));
    const sentList = (currentUser?.friendRequestsSent || []).map((id) => String(id));
    const receivedList = (currentUser?.friendRequestsReceived || []).map((id) => String(id));

    let dbUsers = [];
    try {
      if (mongoose.connection.readyState === 1) {
        dbUsers = await User.find().select('-password').lean();
      }
    } catch (err) {
      console.warn('⚠️ MongoDB Atlas DB fallback for getAllUsers:', err.message);
    }

    const { memoryUsers } = require('./authController');

    // Deduplicate by _id and merge in-memory registered users if Atlas fallback was active
    const seenIds = new Set();
    const dedupedUsers = [];
    for (const u of dbUsers) {
      const idStr = String(u._id);
      if (!seenIds.has(idStr)) {
        seenIds.add(idStr);
        dedupedUsers.push(u);
      }
    }

    const existingEmails = new Set(dedupedUsers.map((u) => (u.email || '').toLowerCase()));
    if (memoryUsers) {
      for (const mu of memoryUsers.values()) {
        const idStr = String(mu._id);
        if (mu.email && !existingEmails.has(mu.email.toLowerCase()) && !seenIds.has(idStr)) {
          dedupedUsers.push(mu);
          existingEmails.add(mu.email.toLowerCase());
          seenIds.add(idStr);
        }
      }
    }

    const formattedUsers = dedupedUsers.map((u) => {
      const uIdStr = String(u._id);
      let relationship = 'none';

      if (idsEqual(uIdStr, currentUserId)) {
        relationship = 'self';
      } else if (myFriendsList.includes(uIdStr)) {
        relationship = 'friends';
      } else if (sentList.includes(uIdStr)) {
        relationship = 'pending_sent';
      } else if (receivedList.includes(uIdStr)) {
        relationship = 'pending_received';
      }

      // Calculate mutual friends count
      const peerFriendsList = (u.friends || []).map((id) => String(id));
      const mutualFriends = myFriendsList.filter((fId) => peerFriendsList.includes(fId));

      return {
        _id: u._id,
        id: u._id,
        name: u.name,
        email: u.email,
        avatar: u.avatar || '',
        domainTrack: u.domainTrack || 'Web Development',
        bio: u.bio || '',
        skills: u.skills || ['JavaScript', 'React'],
        reputation: u.reputation || 100,
        githubUsername: sanitizeSocialHandle(u.githubUsername, 'github'),
        instagramUsername: sanitizeSocialHandle(u.instagramUsername, 'instagram'),
        linkedinUsername: sanitizeSocialHandle(u.linkedinUsername, 'linkedin'),
        leetcodeUsername: sanitizeSocialHandle(u.leetcodeUsername, 'leetcode'),
        codeforcesUsername: sanitizeSocialHandle(u.codeforcesUsername, 'codeforces'),
        xUsername: sanitizeSocialHandle(u.xUsername, 'x'),
        location: u.location || 'Global Community',
        relationship,
        mutualFriendsCount: mutualFriends.length,
        isOnline: u.isOnline !== undefined ? u.isOnline : true,
        isSample: Boolean(u.isSample),
      };
    });

    res.json(formattedUsers);
  } catch (error) {
    console.error('getAllUsers Error:', error);
    res.status(500).json({ message: 'Server error retrieving community users' });
  }
};

// @desc    Send Friend Request to Target User
// @route   POST /api/users/request-connect/:targetUserId
// @access  Private
const sendFriendRequest = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const { targetUserId } = req.params;

    if (idsEqual(currentUserId, targetUserId)) {
      return res.status(400).json({ message: 'You cannot send a friend request to yourself' });
    }

    try {
      const currentUser = await User.findById(currentUserId);
      const targetUser = await User.findById(targetUserId);

      if (currentUser && targetUser) {
        if (!currentUser.friendRequestsSent.some((id) => idsEqual(id, targetUserId))) {
          currentUser.friendRequestsSent.push(targetUserId);
          await currentUser.save();
        }
        if (!targetUser.friendRequestsReceived.some((id) => idsEqual(id, currentUserId))) {
          targetUser.friendRequestsReceived.push(currentUserId);
          await targetUser.save();
        }
      }
    } catch (err) {
      console.warn('⚠️ DB fallback for sendFriendRequest:', err.message);
    }

    res.json({ message: 'Friend request sent successfully', status: 'pending_sent' });
  } catch (error) {
    console.error('sendFriendRequest Error:', error);
    res.status(500).json({ message: 'Server error sending friend request' });
  }
};

// @desc    Cancel Sent Friend Request
// @route   POST /api/users/cancel-request/:targetUserId
// @access  Private
const cancelFriendRequest = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const { targetUserId } = req.params;

    try {
      const currentUser = await User.findById(currentUserId);
      const targetUser = await User.findById(targetUserId);

      if (currentUser) {
        currentUser.friendRequestsSent = currentUser.friendRequestsSent.filter(
          (id) => !idsEqual(id, targetUserId)
        );
        await currentUser.save();
      }

      if (targetUser) {
        targetUser.friendRequestsReceived = targetUser.friendRequestsReceived.filter(
          (id) => !idsEqual(id, currentUserId)
        );
        await targetUser.save();
      }
    } catch (err) {
      console.warn('⚠️ DB fallback for cancelFriendRequest:', err.message);
    }

    res.json({ message: 'Friend request cancelled', status: 'none' });
  } catch (error) {
    console.error('cancelFriendRequest Error:', error);
    res.status(500).json({ message: 'Server error cancelling friend request' });
  }
};

// @desc    Accept Received Friend Request (Mutual Connection)
// @route   POST /api/users/accept-request/:requesterId
// @access  Private
const acceptFriendRequest = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const { requesterId } = req.params;

    try {
      const currentUser = await User.findById(currentUserId);
      const requesterUser = await User.findById(requesterId);

      if (currentUser) {
        currentUser.friendRequestsReceived = currentUser.friendRequestsReceived.filter(
          (id) => !idsEqual(id, requesterId)
        );
        if (!currentUser.friends.some((id) => idsEqual(id, requesterId))) {
          currentUser.friends.push(requesterId);
        }
        await currentUser.save();
      }

      if (requesterUser) {
        requesterUser.friendRequestsSent = requesterUser.friendRequestsSent.filter(
          (id) => !idsEqual(id, currentUserId)
        );
        if (!requesterUser.friends.some((id) => idsEqual(id, currentUserId))) {
          requesterUser.friends.push(currentUserId);
        }
        await requesterUser.save();
      }
    } catch (err) {
      console.warn('⚠️ DB fallback for acceptFriendRequest:', err.message);
    }

    res.json({ message: 'Friend request accepted! You are now connected.', status: 'friends' });
  } catch (error) {
    console.error('acceptFriendRequest Error:', error);
    res.status(500).json({ message: 'Server error accepting friend request' });
  }
};

// @desc    Decline Received Friend Request
// @route   POST /api/users/decline-request/:requesterId
// @access  Private
const declineFriendRequest = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const { requesterId } = req.params;

    try {
      const currentUser = await User.findById(currentUserId);
      const requesterUser = await User.findById(requesterId);

      if (currentUser) {
        currentUser.friendRequestsReceived = currentUser.friendRequestsReceived.filter(
          (id) => !idsEqual(id, requesterId)
        );
        await currentUser.save();
      }

      if (requesterUser) {
        requesterUser.friendRequestsSent = requesterUser.friendRequestsSent.filter(
          (id) => !idsEqual(id, currentUserId)
        );
        await requesterUser.save();
      }
    } catch (err) {
      console.warn('⚠️ DB fallback for declineFriendRequest:', err.message);
    }

    res.json({ message: 'Friend request declined', status: 'none' });
  } catch (error) {
    console.error('declineFriendRequest Error:', error);
    res.status(500).json({ message: 'Server error declining friend request' });
  }
};

// @desc    Unfriend / Disconnect User
// @route   POST /api/users/unfriend/:targetUserId
// @access  Private
const unfriendUser = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const { targetUserId } = req.params;

    try {
      const currentUser = await User.findById(currentUserId);
      const targetUser = await User.findById(targetUserId);

      if (currentUser) {
        currentUser.friends = currentUser.friends.filter((id) => !idsEqual(id, targetUserId));
        await currentUser.save();
      }

      if (targetUser) {
        targetUser.friends = targetUser.friends.filter((id) => !idsEqual(id, currentUserId));
        await targetUser.save();
      }
    } catch (err) {
      console.warn('⚠️ DB fallback for unfriendUser:', err.message);
    }

    res.json({ message: 'User removed from friends', status: 'none' });
  } catch (error) {
    console.error('unfriendUser Error:', error);
    res.status(500).json({ message: 'Server error removing friend' });
  }
};

// @desc    Update User Social Links & Profile Info (Smart Sanitized)
// @route   PUT /api/users/socials
// @access  Private
const updateSocials = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const {
      name,
      domainTrack,
      bio,
      avatar,
      githubUsername,
      instagramUsername,
      linkedinUsername,
      leetcodeUsername,
      codeforcesUsername,
      xUsername,
      skills,
    } = req.body;

    const cleanGh = sanitizeSocialHandle(githubUsername, 'github');
    const cleanInsta = sanitizeSocialHandle(instagramUsername, 'instagram');
    const cleanLi = sanitizeSocialHandle(linkedinUsername, 'linkedin');
    const cleanLeetcode = sanitizeSocialHandle(leetcodeUsername, 'leetcode');
    const cleanCodeforces = sanitizeSocialHandle(codeforcesUsername, 'codeforces');
    const cleanX = sanitizeSocialHandle(xUsername, 'x');

    let updatedUser = null;
    try {
      updatedUser = await User.findById(currentUserId);
      if (updatedUser) {
        if (name) updatedUser.name = name;
        if (domainTrack) updatedUser.domainTrack = domainTrack;
        if (bio !== undefined) updatedUser.bio = bio;
        if (avatar !== undefined) updatedUser.avatar = avatar;
        if (Array.isArray(skills)) updatedUser.skills = skills;
        if (githubUsername !== undefined) updatedUser.githubUsername = cleanGh;
        if (instagramUsername !== undefined) updatedUser.instagramUsername = cleanInsta;
        if (linkedinUsername !== undefined) updatedUser.linkedinUsername = cleanLi;
        if (leetcodeUsername !== undefined) updatedUser.leetcodeUsername = cleanLeetcode;
        if (codeforcesUsername !== undefined) updatedUser.codeforcesUsername = cleanCodeforces;
        if (xUsername !== undefined) updatedUser.xUsername = cleanX;

        await updatedUser.save();
      }
    } catch (err) {
      console.warn('⚠️ DB fallback for updateSocials:', err.message);
    }

    if (!updatedUser) {
      updatedUser = {
        ...req.user,
        name: name || req.user.name,
        domainTrack: domainTrack || req.user.domainTrack,
        bio: bio !== undefined ? bio : req.user.bio,
        avatar: avatar !== undefined ? avatar : req.user.avatar,
        skills: Array.isArray(skills) ? skills : req.user.skills,
        githubUsername: githubUsername !== undefined ? cleanGh : req.user.githubUsername,
        instagramUsername: instagramUsername !== undefined ? cleanInsta : req.user.instagramUsername,
        linkedinUsername: linkedinUsername !== undefined ? cleanLi : req.user.linkedinUsername,
        leetcodeUsername: leetcodeUsername !== undefined ? cleanLeetcode : req.user.leetcodeUsername,
        codeforcesUsername: codeforcesUsername !== undefined ? cleanCodeforces : req.user.codeforcesUsername,
        xUsername: xUsername !== undefined ? cleanX : req.user.xUsername,
      };
    }

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      avatar: updatedUser.avatar || '',
      domainTrack: updatedUser.domainTrack,
      bio: updatedUser.bio,
      skills: updatedUser.skills || [],
      githubUsername: updatedUser.githubUsername || '',
      instagramUsername: updatedUser.instagramUsername || '',
      linkedinUsername: updatedUser.linkedinUsername || '',
      leetcodeUsername: updatedUser.leetcodeUsername || '',
      codeforcesUsername: updatedUser.codeforcesUsername || '',
      xUsername: updatedUser.xUsername || '',
      friends: updatedUser.friends || [],
      friendRequestsSent: updatedUser.friendRequestsSent || [],
      friendRequestsReceived: updatedUser.friendRequestsReceived || [],
    });
  } catch (error) {
    console.error('updateSocials Error:', error);
    res.status(500).json({ message: 'Server error updating profile social links' });
  }
};

// @desc    Send Collaboration Direct Message to Connected Peer
// @route   POST /api/users/messages/:targetUserId
// @access  Private
const sendMessage = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const { targetUserId } = req.params;
    const { text, attachmentUrl, attachmentName } = req.body;

    if ((!text || !text.trim()) && !attachmentUrl) {
      return res.status(400).json({ message: 'Message text or attachment cannot be empty' });
    }

    // Direct messaging is allowed ONLY for matched teammates
    let isMatched = false;
    try {
      if (mongoose.connection.readyState === 1 && String(currentUserId).length === 24) {
        const currentUser = await User.findById(currentUserId).lean();
        isMatched = (currentUser?.friends || []).some((id) => idsEqual(id, targetUserId));
      }
    } catch {
      // fallback
    }

    if (!isMatched && mongoose.connection.readyState === 1 && String(targetUserId).length === 24) {
      return res.status(403).json({ message: 'Direct messaging is allowed only for matched teammates.' });
    }

    let message = null;
    try {
      message = await Message.create({
        sender: currentUserId,
        recipient: targetUserId,
        text: (text || '').trim(),
        attachmentUrl: attachmentUrl || '',
        attachmentName: attachmentName || '',
      });
    } catch (dbErr) {
      console.warn('⚠️ DB fallback for sendMessage:', dbErr.message);
      message = {
        _id: 'msg_' + Date.now(),
        sender: currentUserId,
        recipient: targetUserId,
        text: (text || '').trim(),
        attachmentUrl: attachmentUrl || '',
        attachmentName: attachmentName || '',
        createdAt: new Date(),
      };
      memoryMessages.push(message);
    }

    res.status(201).json(message);
  } catch (error) {
    console.error('sendMessage Error:', error);
    res.status(500).json({ message: 'Server error sending message' });
  }
};

// @desc    Get Message History between Current User and Target Peer
// @route   GET /api/users/messages/:targetUserId
// @access  Private
const getMessages = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const { targetUserId } = req.params;

    let messages = [];
    try {
      messages = await Message.find({
        $or: [
          { sender: currentUserId, recipient: targetUserId },
          { sender: targetUserId, recipient: currentUserId },
        ],
      })
        .sort({ createdAt: 1 })
        .lean();
    } catch (dbErr) {
      console.warn('⚠️ DB fallback for getMessages:', dbErr.message);
      messages = memoryMessages.filter(
        (m) =>
          (idsEqual(m.sender, currentUserId) && idsEqual(m.recipient, targetUserId)) ||
          (idsEqual(m.sender, targetUserId) && idsEqual(m.recipient, currentUserId))
      );
    }

    res.json(messages);
  } catch (error) {
    console.error('getMessages Error:', error);
    res.status(500).json({ message: 'Server error fetching messages' });
  }
};

module.exports = {
  getAllUsers,
  sendFriendRequest,
  cancelFriendRequest,
  acceptFriendRequest,
  declineFriendRequest,
  unfriendUser,
  updateSocials,
  sendMessage,
  getMessages,
};
