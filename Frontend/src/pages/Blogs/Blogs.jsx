import { useState, useEffect, useCallback } from 'react';
import {
  BookOpen,
  PenSquare,
  Search,
  Heart,
  MessageCircle,
  Clock,
  Tag,
  X,
  Send,
  Sparkles,
  Trash2,
  Eye,
  Edit3,
  TrendingUp,
  UserCheck,
  Layers,
  Image as ImageIcon,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useAppStore } from '../../store/useAppStore';
import { API_URL } from '../../lib/api';

const CATEGORIES = [
  'All Categories',
  'Engineering',
  'Tutorial',
  'Architecture',
  'AI & ML',
  'Career',
  'DevOps',
];

const WRITE_CATEGORIES = CATEGORIES.filter((c) => c !== 'All Categories');

const API_BASE = `${API_URL}/api/blogs`;

const Blogs = () => {
  const { user, token } = useAppStore();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeNavTab, setActiveNavTab] = useState('all'); // 'all' | 'mine' | 'top'
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [searchQuery, setSearchQuery] = useState('');

  // Blog Writer Modal State
  const [showWriteModal, setShowWriteModal] = useState(false);
  const [editorMode, setEditorMode] = useState('write'); // 'write' | 'preview'
  const [publishing, setPublishing] = useState(false);
  const [newBlog, setNewBlog] = useState({
    title: '',
    summary: '',
    category: 'Engineering',
    coverImage: '',
    tags: '',
    content: '',
  });

  // Full Article Reader Modal State
  const [activeBlog, setActiveBlog] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  const formatBlog = useCallback(
    (b) => {
      const userLiked = b.likes?.some((id) =>
        typeof id === 'string' ? id === user?._id : id?._id === user?._id
      );
      return {
        ...b,
        id: b._id,
        authorName: b.authorName || 'Developer',
        authorRole: b.authorRole || 'Fullstack Developer',
        avatar: (b.authorName || 'CH').slice(0, 2).toUpperCase(),
        category: b.category || 'Engineering',
        tags: Array.isArray(b.tags) && b.tags.length > 0 ? b.tags : ['CodeHub'],
        readTime: b.readTime || Math.max(1, Math.ceil((b.content || '').split(/\s+/).length / 200)),
        likesCount: Array.isArray(b.likes) ? b.likes.length : 0,
        isLiked: Boolean(userLiked),
        comments: Array.isArray(b.comments) ? b.comments : [],
        formattedDate: b.createdAt ? new Date(b.createdAt).toLocaleDateString() : 'Recently',
      };
    },
    [user?._id]
  );

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(API_BASE);
      if (res.ok) {
        const data = await res.json();
        setBlogs(data.map(formatBlog));
      }
    } catch (err) {
      console.warn('Failed to fetch blogs:', err.message);
      toast.error('Could not load blogs from server.');
    } finally {
      setLoading(false);
    }
  }, [formatBlog]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const isOwnBlog = (blog) => {
    if (!user) return false;
    if (blog.author && user._id && String(blog.author) === String(user._id)) return true;
    return blog.authorName === user.name;
  };

  const handlePublishBlog = async (e) => {
    e.preventDefault();
    if (!newBlog.title.trim() || !newBlog.content.trim()) {
      toast.error('Please enter both a blog title and article content.');
      return;
    }

    const tagsArray = newBlog.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    setPublishing(true);
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;

      const res = await fetch(API_BASE, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          title: newBlog.title.trim(),
          summary: newBlog.summary.trim(),
          category: newBlog.category,
          coverImage: newBlog.coverImage.trim(),
          tags: tagsArray,
          content: newBlog.content.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to publish blog');
      }

      const formatted = formatBlog(data);
      setBlogs((prev) => [formatted, ...prev]);
      setShowWriteModal(false);
      setEditorMode('write');
      setNewBlog({
        title: '',
        summary: '',
        category: 'Engineering',
        coverImage: '',
        tags: '',
        content: '',
      });
      setActiveNavTab('all');
      setSelectedCategory('All Categories');
      toast.success('Blog published!');
    } catch (err) {
      console.error('Publish Blog Error:', err);
      toast.error(err.message || 'Could not publish blog.');
    } finally {
      setPublishing(false);
    }
  };

  const handleLikeBlog = async (e, blogId) => {
    if (e) e.stopPropagation();

    setBlogs((prev) =>
      prev.map((b) =>
        b._id === blogId
          ? {
              ...b,
              likesCount: b.isLiked ? Math.max(0, b.likesCount - 1) : b.likesCount + 1,
              isLiked: !b.isLiked,
            }
          : b
      )
    );

    if (activeBlog && activeBlog._id === blogId) {
      setActiveBlog((prev) => ({
        ...prev,
        likesCount: prev.isLiked ? Math.max(0, prev.likesCount - 1) : prev.likesCount + 1,
        isLiked: !prev.isLiked,
      }));
    }

    try {
      const headers = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch(`${API_BASE}/${blogId}/like`, {
        method: 'PUT',
        headers,
      });
      if (res.ok) {
        const result = await res.json();
        setBlogs((prev) =>
          prev.map((b) =>
            b._id === blogId
              ? { ...b, likesCount: result.likesCount, isLiked: result.isLiked }
              : b
          )
        );
        if (activeBlog && activeBlog._id === blogId) {
          setActiveBlog((prev) => ({
            ...prev,
            likesCount: result.likesCount,
            isLiked: result.isLiked,
          }));
        }
      }
    } catch {
      console.warn('Failed to sync blog like');
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!activeBlog || !commentText.trim()) return;

    setSubmittingComment(true);
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;

      const res = await fetch(`${API_BASE}/${activeBlog._id}/comment`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ text: commentText.trim() }),
      });

      const updatedComments = await res.json();
      if (!res.ok) {
        throw new Error(updatedComments.message || 'Failed to submit comment');
      }

      setBlogs((prev) =>
        prev.map((b) => (b._id === activeBlog._id ? { ...b, comments: updatedComments } : b))
      );
      setActiveBlog((prev) => ({ ...prev, comments: updatedComments }));
      setCommentText('');
      toast.success('Comment added!');
    } catch (err) {
      toast.error(err.message || 'Could not post comment.');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteBlog = async (e, blogId) => {
    if (e) e.stopPropagation();

    try {
      const headers = {};
      if (token) headers.Authorization = `Bearer ${token}`;

      const res = await fetch(`${API_BASE}/${blogId}`, {
        method: 'DELETE',
        headers,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Failed to delete blog');
      }

      setBlogs((prev) => prev.filter((b) => b._id !== blogId));
      if (activeBlog && activeBlog._id === blogId) {
        setActiveBlog(null);
      }
      toast.success('Blog removed.');
    } catch (err) {
      toast.error(err.message || 'Could not delete blog.');
    }
  };

  const myBlogsCount = blogs.filter(isOwnBlog).length;
  const topBlogsCount = blogs.filter((b) => b.likesCount > 0).length;

  const filteredBlogs = blogs
    .filter((b) => {
      const matchesCategory =
        selectedCategory === 'All Categories' || b.category === selectedCategory;

      let matchesNav = true;
      if (activeNavTab === 'mine') matchesNav = isOwnBlog(b);
      if (activeNavTab === 'top') matchesNav = b.likesCount > 0 || b.comments.length > 0;

      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        (b.summary || '').toLowerCase().includes(q) ||
        b.content.toLowerCase().includes(q) ||
        b.authorName.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesNav && matchesSearch;
    })
    .sort((a, b) => {
      if (activeNavTab === 'top') {
        return b.likesCount - a.likesCount;
      }
      return 0;
    });

  const draftWordCount = newBlog.content.trim().split(/\s+/).filter(Boolean).length;
  const draftReadTime = Math.max(1, Math.ceil(draftWordCount / 200));

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-[1550px] mx-auto space-y-8 font-sans">
      {/* Top Header Card */}
      <div className="bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            <BookOpen className="w-4 h-4 text-black dark:text-white" />
            <span>DEVELOPER PUBLISHING STUDIO</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-gray-900 dark:text-white font-tagline tracking-tight">
            CodeHub Engineering Blogs
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">
            Write deep-dive tutorials, share architecture notes, document build logs, and learn from fellow builders.
          </p>
        </div>

        <button
          onClick={() => setShowWriteModal(true)}
          className="bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs px-5 py-3 rounded-2xl shadow-sm flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer self-start md:self-auto shrink-0"
        >
          <PenSquare className="w-4 h-4" />
          <span>Write Blog</span>
        </button>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Navigation & Categories */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-4 shadow-sm space-y-1">
            <span className="text-[10px] font-mono font-extrabold uppercase text-gray-400 px-3 py-2 block tracking-widest">
              BLOG FEED
            </span>

            {[
              { id: 'all', label: 'All Articles', icon: BookOpen, count: blogs.length },
              { id: 'mine', label: 'My Published Blogs', icon: UserCheck, count: myBlogsCount },
              { id: 'top', label: 'Featured & Liked', icon: TrendingUp, count: topBlogsCount },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeNavTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveNavTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition cursor-pointer ${
                    isActive
                      ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-neutral-800'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                      isActive
                        ? 'bg-white/20 text-white dark:bg-black/20 dark:text-black'
                        : 'bg-gray-100 dark:bg-neutral-800 text-gray-500'
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-4 shadow-sm space-y-1.5">
            <span className="text-[10px] font-mono font-extrabold uppercase text-gray-400 px-3 py-1 block tracking-widest">
              TOPICS
            </span>
            <div className="flex flex-wrap gap-2 px-1 pt-1">
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      isSelected
                        ? 'bg-black text-white dark:bg-white dark:text-black'
                        : 'bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Write Prompt Card */}
          <div className="bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-white">
              <Sparkles className="w-4 h-4" />
              <span>Share what you built</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Turn your project hurdles, hackathon lessons, or weekend experiments into a crisp engineering post.
            </p>
            <button
              onClick={() => setShowWriteModal(true)}
              className="w-full py-2.5 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold hover:opacity-90 transition cursor-pointer"
            >
              Start Writing
            </button>
          </div>
        </div>

        {/* Main Column: Search + Blog Cards */}
        <div className="lg:col-span-9 space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blogs by title, topic, author, or #tag..."
              className="w-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-2xl pl-11 pr-4 py-3.5 text-sm focus:outline-none focus:border-black dark:focus:border-white transition shadow-sm"
            />
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 h-64 animate-pulse"
                />
              ))}
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-12 text-center space-y-4">
              <BookOpen className="w-10 h-10 mx-auto text-gray-400" />
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">No blogs match your filter</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Be the first to publish an article in this topic!
                </p>
              </div>
              <button
                onClick={() => setShowWriteModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-xs font-bold hover:opacity-90 transition cursor-pointer"
              >
                <PenSquare className="w-3.5 h-3.5" />
                Write a Blog
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredBlogs.map((blog) => (
                <motion.article
                  key={blog._id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setActiveBlog(blog)}
                  className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-gray-300 dark:hover:border-neutral-700 transition cursor-pointer flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-3">
                    {blog.coverImage && (
                      <div className="w-full h-40 rounded-2xl overflow-hidden bg-gray-100 dark:bg-neutral-800 border border-gray-100 dark:border-neutral-800">
                        <img
                          src={blog.coverImage}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    )}

                    {/* Category & Read Time */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-gray-100 dark:bg-neutral-800 text-gray-800 dark:text-gray-200">
                        {blog.category}
                      </span>
                      <div className="flex items-center gap-3 text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {blog.readTime} min read
                        </span>
                        {isOwnBlog(blog) && (
                          <button
                            onClick={(e) => handleDeleteBlog(e, blog._id)}
                            title="Delete blog"
                            className="p-1 rounded-lg hover:bg-rose-500/10 text-gray-400 hover:text-rose-500 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Title & Summary */}
                    <h2 className="text-lg font-extrabold text-gray-900 dark:text-white leading-snug group-hover:underline">
                      {blog.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed">
                      {blog.summary || blog.content}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {blog.tags.slice(0, 4).map((tag, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 text-[10px] font-mono text-gray-600 dark:text-gray-400"
                        >
                          <Tag className="w-2.5 h-2.5" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer: Author + Engagement */}
                  <div className="pt-4 border-t border-gray-100 dark:border-neutral-800 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-xs font-bold shrink-0">
                        {blog.avatar}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-900 dark:text-white truncate">
                          {blog.authorName}
                        </p>
                        <p className="text-[10px] text-gray-500 truncate">
                          {blog.formattedDate} · {blog.authorRole}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        onClick={(e) => handleLikeBlog(e, blog._id)}
                        className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full transition cursor-pointer ${
                          blog.isLiked
                            ? 'bg-rose-500/15 text-rose-500'
                            : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-neutral-800'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${blog.isLiked ? 'fill-current' : ''}`} />
                        <span>{blog.likesCount}</span>
                      </button>

                      <span className="flex items-center gap-1 text-xs font-bold text-gray-500">
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{blog.comments.length}</span>
                      </span>

                      <span className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1">
                        Read
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Write Blog Modal */}
      <AnimatePresence>
        {showWriteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowWriteModal(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl shadow-2xl overflow-hidden my-auto"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-neutral-800">
                <div className="flex items-center gap-2.5">
                  <PenSquare className="w-5 h-5 text-black dark:text-white" />
                  <h2 className="text-lg font-extrabold text-gray-900 dark:text-white">
                    Write a New Blog
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex bg-gray-100 dark:bg-neutral-800 p-1 rounded-xl text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setEditorMode('write')}
                      className={`px-3 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition ${
                        editorMode === 'write'
                          ? 'bg-white dark:bg-black text-black dark:text-white shadow-sm'
                          : 'text-gray-500'
                      }`}
                    >
                      <Edit3 className="w-3 h-3" />
                      Write
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorMode('preview')}
                      className={`px-3 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition ${
                        editorMode === 'preview'
                          ? 'bg-white dark:bg-black text-black dark:text-white shadow-sm'
                          : 'text-gray-500'
                      }`}
                    >
                      <Eye className="w-3 h-3" />
                      Preview
                    </button>
                  </div>
                  <button
                    onClick={() => setShowWriteModal(false)}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-500 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <form onSubmit={handlePublishBlog} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                {editorMode === 'write' ? (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                        Blog Title *
                      </label>
                      <input
                        type="text"
                        value={newBlog.title}
                        onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                        placeholder="e.g., How We Cut API Latency by 60% Using Redis Caching"
                        required
                        className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-black dark:focus:border-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                          Category
                        </label>
                        <select
                          value={newBlog.category}
                          onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                          className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black dark:focus:border-white"
                        >
                          {WRITE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                          Tags (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={newBlog.tags}
                          onChange={(e) => setNewBlog({ ...newBlog, tags: e.target.value })}
                          placeholder="React, Node.js, System Design"
                          className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black dark:focus:border-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                        Short Summary (optional)
                      </label>
                      <input
                        type="text"
                        value={newBlog.summary}
                        onChange={(e) => setNewBlog({ ...newBlog, summary: e.target.value })}
                        placeholder="A 1-2 line hook shown on the blog feed card..."
                        className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-black dark:focus:border-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5" />
                        Cover Image URL (optional)
                      </label>
                      <input
                        type="url"
                        value={newBlog.coverImage}
                        onChange={(e) => setNewBlog({ ...newBlog, coverImage: e.target.value })}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-black dark:focus:border-white"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300">
                          Article Content *
                        </label>
                        <span className="text-[11px] font-mono text-gray-500">
                          {draftWordCount} words · ~{draftReadTime} min read
                        </span>
                      </div>
                      <textarea
                        rows={10}
                        value={newBlog.content}
                        onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                        placeholder="Write your full article here. Separate paragraphs with a blank line..."
                        required
                        className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-2xl px-4 py-3 text-sm leading-relaxed focus:outline-none focus:border-black dark:focus:border-white resize-y"
                      />
                    </div>
                  </>
                ) : (
                  <div className="space-y-4 bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-2xl p-6">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="px-2.5 py-0.5 rounded-full bg-gray-200 dark:bg-neutral-800 text-gray-800 dark:text-gray-200 font-bold">
                        {newBlog.category}
                      </span>
                      <span>· {draftReadTime} min read</span>
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 dark:text-white">
                      {newBlog.title || 'Untitled Blog'}
                    </h3>
                    {newBlog.summary && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                        {newBlog.summary}
                      </p>
                    )}
                    {newBlog.coverImage && (
                      <img
                        src={newBlog.coverImage}
                        alt="Cover preview"
                        className="w-full h-52 object-cover rounded-2xl border border-gray-200 dark:border-neutral-800"
                      />
                    )}
                    <div className="space-y-3 text-sm text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-line">
                      {newBlog.content || 'Start writing in the Write tab to preview your article here.'}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100 dark:border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setShowWriteModal(false)}
                    className="px-5 py-2.5 rounded-full text-xs font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-neutral-800 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={publishing}
                    className="px-6 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-xs font-extrabold hover:opacity-90 transition cursor-pointer disabled:opacity-50"
                  >
                    {publishing ? 'Publishing...' : 'Publish Blog'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {activeBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveBlog(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl shadow-2xl overflow-hidden my-auto"
            >
              {/* Reader Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-neutral-800">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100 dark:bg-neutral-800 text-gray-800 dark:text-gray-200">
                    {activeBlog.category}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {activeBlog.readTime} min read
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {isOwnBlog(activeBlog) && (
                    <button
                      onClick={(e) => handleDeleteBlog(e, activeBlog._id)}
                      className="px-3 py-1.5 rounded-full text-xs font-bold text-rose-500 hover:bg-rose-500/10 flex items-center gap-1 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  )}
                  <button
                    onClick={() => setActiveBlog(null)}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-500 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Reader Body */}
              <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
                <div className="space-y-4">
                  <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white leading-tight">
                    {activeBlog.title}
                  </h1>

                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-sm font-bold">
                        {activeBlog.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">
                          {activeBlog.authorName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {activeBlog.authorRole} · Published {activeBlog.formattedDate}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={(e) => handleLikeBlog(e, activeBlog._id)}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                        activeBlog.isLiked
                          ? 'bg-rose-500/15 text-rose-500 border border-rose-500/30'
                          : 'bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 hover:opacity-80'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${activeBlog.isLiked ? 'fill-current' : ''}`} />
                      <span>{activeBlog.likesCount} Likes</span>
                    </button>
                  </div>
                </div>

                {activeBlog.coverImage && (
                  <img
                    src={activeBlog.coverImage}
                    alt={activeBlog.title}
                    className="w-full max-h-80 object-cover rounded-2xl border border-gray-200 dark:border-neutral-800"
                  />
                )}

                <div className="space-y-4 text-sm sm:text-base text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-line border-t border-b border-gray-100 dark:border-neutral-800 py-6">
                  {activeBlog.content}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {activeBlog.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-gray-100 dark:bg-neutral-800 text-xs font-mono text-gray-700 dark:text-gray-300"
                    >
                      <Layers className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Comments Section */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Discussion ({activeBlog.comments.length})
                  </h3>

                  <form onSubmit={handleAddComment} className="flex gap-2">
                    <input
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Share your thoughts on this article..."
                      className="flex-1 bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-black dark:focus:border-white"
                    />
                    <button
                      type="submit"
                      disabled={submittingComment || !commentText.trim()}
                      className="px-4 py-2.5 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold flex items-center gap-1.5 hover:opacity-90 transition cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Post
                    </button>
                  </form>

                  <div className="space-y-3">
                    {activeBlog.comments.length === 0 ? (
                      <p className="text-xs text-gray-500">
                        No comments yet. Start the conversation!
                      </p>
                    ) : (
                      activeBlog.comments.map((c, idx) => (
                        <div
                          key={idx}
                          className="bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 rounded-2xl p-3.5 space-y-1"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-gray-900 dark:text-white">
                              {c.authorName}
                            </span>
                            <span className="text-[10px] text-gray-400">
                              {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : 'Recently'}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                            {c.text}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Blogs;
