const mongoose = require('mongoose');
const Blog = require('../models/Blog');

const estimateReadTime = (text = '') => {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

// Memory fallback store for developer blogs
const memoryBlogs = [
  {
    _id: 'blog_sample_1',
    authorName: 'Asha Kapoor',
    authorRole: 'Fullstack Architect',
    authorAvatar: '',
    category: 'Architecture',
    title: 'Designing Resilient WebSocket Gateways with Node.js and Redis Pub/Sub',
    summary:
      'How to scale real-time presence, room broadcasting, and graceful reconnection across multiple Node.js worker instances.',
    content:
      'Scaling real-time features past a single Node.js process requires decoupling socket state from local process memory.\n\nWhen we built the CodeHub collaboration engine, storing online user maps in memory worked for local development, but broke immediately behind a load balancer. By introducing a Redis Pub/Sub adapter, each Socket.IO instance subscribes to room channels and forwards events seamlessly.\n\nKey takeaways:\n1. Always emit heartbeats and handle disconnect cleanup defensively.\n2. Keep payloads compact and validate room membership before broadcasting.\n3. Fall back gracefully to REST polling if a client is behind a restrictive proxy.',
    coverImage: '',
    tags: ['Node.js', 'Socket.IO', 'Redis', 'Architecture'],
    readTime: 3,
    likes: [],
    comments: [
      {
        authorName: 'Rahul Verma',
        text: 'Great breakdown of Pub/Sub fan-out! We hit this exact bottleneck during our hackathon.',
        createdAt: new Date(Date.now() - 3600000),
      },
    ],
    createdAt: new Date(Date.now() - 86400000),
  },
  {
    _id: 'blog_sample_2',
    authorName: 'Marcus Miller',
    authorRole: 'AI & Systems Engineer',
    authorAvatar: '',
    category: 'Tutorial',
    title: 'Zero-Boilerplate State Management in React 19 with Zustand',
    summary:
      'A practical guide to keeping auth tokens, theme state, and async UI modals clean without Redux overhead.',
    content:
      'Modern React applications rarely need heavy global state ceremony. With Zustand, you can co-locate persistence logic and actions inside a single readable store.\n\nIn CodeHub, our app store manages theme synchronization, JWT persistence, and onboarding state in under 100 lines. Because selectors subscribe only to the slices a component reads, unnecessary re-renders stay minimal.\n\nPro tip: Keep derived UI state local inside components, and reserve your global store for cross-route session and socket state.',
    coverImage: '',
    tags: ['React 19', 'Zustand', 'Frontend', 'State'],
    readTime: 2,
    likes: [],
    comments: [],
    createdAt: new Date(Date.now() - 172800000),
  },
];

// @desc    Get all blogs
// @route   GET /api/blogs
const getBlogs = async (req, res) => {
  try {
    let blogs = [];
    try {
      if (mongoose.connection.readyState === 1) {
        blogs = await Blog.find().sort({ createdAt: -1 }).lean();
      }
    } catch (err) {
      console.warn('⚠️ DB lookup fallback for getBlogs:', err.message);
    }

    if (!blogs || blogs.length === 0) {
      blogs = memoryBlogs;
    }

    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch blogs', error: error.message });
  }
};

// @desc    Get single blog by ID
// @route   GET /api/blogs/:id
const getBlogById = async (req, res) => {
  try {
    const blogId = req.params.id;
    let blog = null;

    try {
      if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(blogId)) {
        blog = await Blog.findById(blogId).lean();
      }
    } catch (err) {
      console.warn('⚠️ DB lookup fallback for getBlogById:', err.message);
    }

    if (!blog) {
      blog = memoryBlogs.find((b) => String(b._id) === String(blogId));
    }

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch blog', error: error.message });
  }
};

// @desc    Publish a new blog article
// @route   POST /api/blogs
const createBlog = async (req, res) => {
  try {
    const { title, summary, content, category, coverImage, tags } = req.body;
    if (!title || !title.trim() || !content || !content.trim()) {
      return res.status(400).json({ message: 'Blog title and content are required' });
    }

    const currentUserId = req.user?._id || 'guest_user';
    const authorId = mongoose.Types.ObjectId.isValid(currentUserId)
      ? currentUserId
      : undefined;

    const cleanContent = content.trim();
    const cleanSummary =
      summary && summary.trim()
        ? summary.trim()
        : cleanContent.slice(0, 160) + (cleanContent.length > 160 ? '...' : '');

    const blogData = {
      _id: 'blog_' + Date.now(),
      author: authorId,
      authorName: req.user?.name || 'Developer',
      authorRole: req.user?.domainTrack || 'Fullstack Developer',
      authorAvatar: req.user?.avatar || '',
      category: category || 'Engineering',
      title: title.trim(),
      summary: cleanSummary,
      content: cleanContent,
      coverImage: coverImage ? coverImage.trim() : '',
      tags: Array.isArray(tags) ? tags : [],
      readTime: estimateReadTime(cleanContent),
      likes: [],
      comments: [],
      createdAt: new Date(),
    };

    try {
      if (mongoose.connection.readyState === 1) {
        const blog = new Blog({
          ...blogData,
          _id: undefined,
        });
        const savedBlog = await blog.save();
        return res.status(201).json(savedBlog);
      }
    } catch (dbErr) {
      console.warn('⚠️ DB save fallback for createBlog:', dbErr.message);
    }

    memoryBlogs.unshift(blogData);
    res.status(201).json(blogData);
  } catch (error) {
    console.error('createBlog Error:', error);
    res.status(500).json({ message: 'Failed to publish blog', error: error.message });
  }
};

// @desc    Delete a blog article
// @route   DELETE /api/blogs/:id
const deleteBlog = async (req, res) => {
  try {
    const blogId = req.params.id;
    const currentUserId = String(req.user?._id || '');

    try {
      if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(blogId)) {
        const blog = await Blog.findById(blogId);
        if (!blog) {
          return res.status(404).json({ message: 'Blog not found' });
        }
        if (blog.author && String(blog.author) !== currentUserId) {
          return res.status(403).json({ message: 'Not authorized to delete this blog' });
        }
        await blog.deleteOne();
        return res.json({ message: 'Blog deleted successfully' });
      }
    } catch (dbErr) {
      console.warn('⚠️ DB delete fallback for deleteBlog:', dbErr.message);
    }

    const idx = memoryBlogs.findIndex((b) => String(b._id) === String(blogId));
    if (idx === -1) {
      return res.status(404).json({ message: 'Blog not found' });
    }
    const target = memoryBlogs[idx];
    if (
      target.author &&
      currentUserId &&
      String(target.author) !== currentUserId &&
      target.authorName !== req.user?.name
    ) {
      return res.status(403).json({ message: 'Not authorized to delete this blog' });
    }
    memoryBlogs.splice(idx, 1);
    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete blog', error: error.message });
  }
};

// @desc    Like / Unlike a blog
// @route   PUT /api/blogs/:id/like
const toggleLikeBlog = async (req, res) => {
  try {
    const blogId = req.params.id;
    let blog = null;

    try {
      if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(blogId)) {
        blog = await Blog.findById(blogId);
      }
    } catch (dbErr) {
      console.warn('⚠️ DB lookup fallback for toggleLikeBlog:', dbErr.message);
    }

    if (!blog) {
      blog = memoryBlogs.find((b) => String(b._id) === String(blogId));
      if (blog) {
        const userIdStr = String(req.user?._id || 'guest_user');
        const hasLiked = blog.likes.some((id) => String(id) === userIdStr);
        if (hasLiked) {
          blog.likes = blog.likes.filter((id) => String(id) !== userIdStr);
        } else {
          blog.likes.push(userIdStr);
        }
        return res.json({ likesCount: blog.likes.length, isLiked: !hasLiked });
      }
      return res.status(404).json({ message: 'Blog not found' });
    }

    const userIdStr = req.user._id.toString();
    const hasLiked = blog.likes.some((id) => id.toString() === userIdStr);

    if (hasLiked) {
      blog.likes = blog.likes.filter((id) => id.toString() !== userIdStr);
    } else {
      blog.likes.push(req.user._id);
    }

    await blog.save();
    res.json({ likesCount: blog.likes.length, isLiked: !hasLiked });
  } catch (error) {
    res.status(500).json({ message: 'Failed to toggle blog like', error: error.message });
  }
};

// @desc    Add comment to a blog
// @route   POST /api/blogs/:id/comment
const addBlogComment = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Comment text is required' });
    }

    const blogId = req.params.id;
    let blog = null;

    try {
      if (mongoose.connection.readyState === 1 && mongoose.Types.ObjectId.isValid(blogId)) {
        blog = await Blog.findById(blogId);
      }
    } catch (dbErr) {
      console.warn('⚠️ DB lookup fallback for addBlogComment:', dbErr.message);
    }

    const commentObj = {
      authorName: req.user?.name || 'Developer',
      text: text.trim(),
      createdAt: new Date(),
    };

    if (!blog) {
      blog = memoryBlogs.find((b) => String(b._id) === String(blogId));
      if (blog) {
        blog.comments.push(commentObj);
        return res.json(blog.comments);
      }
      return res.status(404).json({ message: 'Blog not found' });
    }

    blog.comments.push(commentObj);
    await blog.save();
    res.json(blog.comments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to add comment', error: error.message });
  }
};

module.exports = {
  getBlogs,
  getBlogById,
  createBlog,
  deleteBlog,
  toggleLikeBlog,
  addBlogComment,
};
