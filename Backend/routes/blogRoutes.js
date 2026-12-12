const express = require('express');
const router = express.Router();
const {
  getBlogs,
  getBlogById,
  createBlog,
  deleteBlog,
  toggleLikeBlog,
  addBlogComment,
} = require('../controllers/blogController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getBlogs);
router.get('/:id', getBlogById);
router.post('/', protect, createBlog);
router.delete('/:id', protect, deleteBlog);
router.put('/:id/like', protect, toggleLikeBlog);
router.post('/:id/comment', protect, addBlogComment);

module.exports = router;
