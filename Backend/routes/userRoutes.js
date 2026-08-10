const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  sendFriendRequest,
  cancelFriendRequest,
  acceptFriendRequest,
  declineFriendRequest,
  unfriendUser,
  updateSocials,
  sendMessage,
  getMessages,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getAllUsers);
router.post('/request-connect/:targetUserId', protect, sendFriendRequest);
router.post('/cancel-request/:targetUserId', protect, cancelFriendRequest);
router.post('/accept-request/:requesterId', protect, acceptFriendRequest);
router.post('/decline-request/:requesterId', protect, declineFriendRequest);
router.post('/unfriend/:targetUserId', protect, unfriendUser);
router.put('/socials', protect, updateSocials);
router.post('/messages/:targetUserId', protect, sendMessage);
router.get('/messages/:targetUserId', protect, getMessages);

module.exports = router;
