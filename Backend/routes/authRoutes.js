const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  googleAuth,
  githubAuth,
  completeOnboarding,
  deleteUserAccount,
  getMe,
  clearAllAccounts,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/google', googleAuth);
router.post('/github', githubAuth);
router.post('/complete-onboarding', protect, completeOnboarding);
router.delete('/delete-account', protect, deleteUserAccount);
router.post('/clear-all-accounts', clearAllAccounts);
router.get('/me', protect, getMe);

module.exports = router;
