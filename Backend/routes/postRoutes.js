const express = require('express');
const router = express.Router();
const {
  getPosts,
  createPost,
  toggleLikePost,
  addComment,
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getPosts);
router.post('/', protect, createPost);
router.put('/:id/like', protect, toggleLikePost);
router.post('/:id/comment', protect, addComment);

module.exports = router;
