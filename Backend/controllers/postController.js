const mongoose = require('mongoose');
const Post = require('../models/Post');

// Memory fallback store for community posts
const memoryPosts = [
  {
    _id: 'post_sample_1',
    authorName: 'Asha Kapoor',
    authorRole: 'Fullstack Architect',
    college: 'IIT Bombay',
    category: 'Hackathon Squad',
    title: 'Architecting Smart Disaster Response System — Need 1 Backend Engineer',
    content: 'Building a disaster response platform using Node.js, Express microservices, and Redis. Looking for a backend developer experienced with WebSocket streaming.',
    tags: ['Node.js', 'Express', 'Redis', 'WebSockets', 'GenAI'],
    likes: [],
    comments: [{ authorName: 'Marcus Miller', text: 'I manage Redis cluster queues! Happy to join the squad.', createdAt: new Date() }],
    createdAt: new Date(Date.now() - 7200000),
  },
  {
    _id: 'post_sample_2',
    authorName: 'Rahul Verma',
    authorRole: 'AI / ML Engineer',
    college: 'BITS Pilani',
    category: 'Project Idea',
    title: 'Automated GitHub PR Security & Static Code Review Bot',
    content: 'Developing an automated CI bot that analyzes pull requests for memory leaks, hydration bugs, and security vulnerabilities using Gemini 1.5 Flash API.',
    tags: ['React 19', 'Gemini AI', 'GitHub Actions', 'Python'],
    likes: [],
    comments: [{ authorName: 'Siddharth Sharma', text: 'Clean architecture. Starred the repo on GitHub!', createdAt: new Date() }],
    createdAt: new Date(Date.now() - 14400000),
  },
];

// @desc    Get all community posts
// @route   GET /api/posts
// @access  Public / Optional Auth
const getPosts = async (req, res) => {
  try {
    let posts = [];
    try {
      if (mongoose.connection.readyState === 1) {
        posts = await Post.find().sort({ createdAt: -1 }).lean();
      }
    } catch (err) {
      console.warn('⚠️ DB lookup fallback for getPosts:', err.message);
    }

    if (!posts || posts.length === 0) {
      posts = memoryPosts;
    }

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch posts', error: error.message });
  }
};

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private / Guest
const createPost = async (req, res) => {
  try {
    const { title, content, category, tags } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const currentUserId = req.user?._id || 'guest_user';
    const authorId = mongoose.Types.ObjectId.isValid(currentUserId)
      ? currentUserId
      : undefined;

    const postData = {
      _id: 'post_' + Date.now(),
      author: authorId,
      authorName: req.user?.name || 'Developer',
      authorRole: req.user?.domainTrack || 'Fullstack Developer',
      college: req.user?.bio || 'CodeHub Member',
      category: category || 'Project Idea',
      title: title.trim(),
      content: content.trim(),
      tags: Array.isArray(tags) ? tags : [],
      likes: [],
      comments: [],
      createdAt: new Date(),
    };

    try {
      if (mongoose.connection.readyState === 1) {
        const post = new Post({
          ...postData,
          _id: undefined,
        });
        const savedPost = await post.save();
        return res.status(201).json(savedPost);
      }
    } catch (dbErr) {
      console.warn('⚠️ DB save fallback for createPost:', dbErr.message);
    }

    // Memory fallback
    memoryPosts.unshift(postData);
    res.status(201).json(postData);
  } catch (error) {
    console.error('createPost Error:', error);
    res.status(500).json({ message: 'Failed to create post', error: error.message });
  }
};

// @desc    Like / Unlike a post
// @route   PUT /api/posts/:id/like
// @access  Private
const toggleLikePost = async (req, res) => {
  try {
    const postId = req.params.id;
    let post = null;

    try {
      if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(postId)) {
        post = await Post.findById(postId);
      }
    } catch (dbErr) {
      console.warn('⚠️ DB lookup fallback for toggleLikePost:', dbErr.message);
    }

    if (!post) {
      post = memoryPosts.find((p) => String(p._id) === String(postId));
      if (post) {
        const userIdStr = String(req.user?._id || 'guest_user');
        const hasLiked = post.likes.some((id) => String(id) === userIdStr);
        if (hasLiked) {
          post.likes = post.likes.filter((id) => String(id) !== userIdStr);
        } else {
          post.likes.push(userIdStr);
        }
        return res.json({ likesCount: post.likes.length, isLiked: !hasLiked });
      }
      return res.status(404).json({ message: 'Post not found' });
    }

    const userIdStr = req.user._id.toString();
    const hasLiked = post.likes.some((id) => id.toString() === userIdStr);

    if (hasLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userIdStr);
    } else {
      post.likes.push(req.user._id);
    }

    await post.save();
    res.json({ likesCount: post.likes.length, isLiked: !hasLiked });
  } catch (error) {
    res.status(500).json({ message: 'Failed to toggle like', error: error.message });
  }
};

// @desc    Add comment to a post
// @route   POST /api/posts/:id/comment
// @access  Private
const addComment = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Comment text is required' });
    }

    const postId = req.params.id;
    let post = null;

    try {
      if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(postId)) {
        post = await Post.findById(postId);
      }
    } catch (dbErr) {
      console.warn('⚠️ DB lookup fallback for addComment:', dbErr.message);
    }

    const commentObj = {
      authorName: req.user?.name || 'Developer',
      text: text.trim(),
      createdAt: new Date(),
    };

    if (!post) {
      post = memoryPosts.find((p) => String(p._id) === String(postId));
      if (post) {
        post.comments.push(commentObj);
        return res.json(post.comments);
      }
      return res.status(404).json({ message: 'Post not found' });
    }

    post.comments.push(commentObj);
    await post.save();
    res.json(post.comments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to add comment', error: error.message });
  }
};

module.exports = {
  getPosts,
  createPost,
  toggleLikePost,
  addComment,
};
