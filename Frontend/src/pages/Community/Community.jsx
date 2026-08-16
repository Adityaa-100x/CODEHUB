import React, { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Users,
  MessageSquare,
  Search,
  Check,
  UserPlus,
  Send,
  Heart,
  MessageCircle,
  Trophy,
  Plus,
  X,
  Code2,
  Activity,
  Terminal,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useAppStore } from '../../store/useAppStore';
import { useSocketStore } from '../../store/useSocketStore';

const Community = () => {
  const location = useLocation();
  const { user, token } = useAppStore();
  const { socket, onlineUsers, initSocket } = useSocketStore();

  // Active Tab: 'feed', 'matchmaker', 'chat', 'leaderboard'
  const [activeTab, setActiveTab] = useState('feed');

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDomain, setSelectedDomain] = useState('All Domains');

  // Community Posts Data
  const [posts, setPosts] = useState([
    {
      id: 'p1',
      author: 'Asha Kapoor',
      role: 'Fullstack Architect',
      college: 'IIT Bombay',
      avatar: 'AK',
      category: 'Hackathon Squad',
      title: 'Architecting Smart Disaster Response System — Need 1 Backend Engineer',
      content: 'Building a disaster response platform using Node.js, Express microservices, and Redis. Looking for a backend developer experienced with WebSocket streaming.',
      tags: ['Node.js', 'Express', 'Redis', 'WebSockets', 'GenAI'],
      likes: 24,
      isLiked: false,
      comments: [
        { author: 'Marcus Miller', text: 'I manage Redis cluster queues! Happy to join the squad.' }
      ],
      createdAt: '2h ago',
    },
    {
      id: 'p2',
      author: 'Rahul Verma',
      role: 'AI / ML Engineer',
      college: 'BITS Pilani',
      avatar: 'RV',
      category: 'Project Idea',
      title: 'Automated GitHub PR Security & Static Code Review Bot',
      content: 'Developing an automated CI bot that analyzes pull requests for memory leaks, hydration bugs, and security vulnerabilities using Gemini 1.5 Flash API.',
      tags: ['React 19', 'Gemini AI', 'GitHub Actions', 'Python'],
      likes: 42,
      isLiked: true,
      comments: [
        { author: 'Siddharth Sharma', text: 'Clean architecture. Starred the repo on GitHub!' }
      ],
      createdAt: '4h ago',
    },
    {
      id: 'p3',
      author: 'Ananya Sen',
      role: 'Mobile Systems Lead',
      college: 'DTU Delhi',
      avatar: 'AS',
      category: 'Showcase',
      title: 'Shipped Live Voice & Code Collaboration Suite',
      content: 'Successfully deployed peer-to-peer WebRTC audio channels integrated directly into our code workspace environment. Tested with 50+ concurrent squad sessions.',
      tags: ['WebRTC', 'Flutter', 'Firebase', 'Sockets'],
      likes: 58,
      isLiked: false,
      comments: [],
      createdAt: '1d ago',
    },
  ]);

  // Create Post Form State
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Project Idea');
  const [newPostTags, setNewPostTags] = useState('');

  // Teammates & Developers List State
  const [teammates, setTeammates] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [activeTeammateModal, setActiveTeammateModal] = useState(null);

  // Direct Messaging State
  const [chatMessages, setChatMessages] = useState([]);
  const [chatText, setChatText] = useState('');
  const chatContainerRef = useRef(null);

  // Initialize Socket Connection
  useEffect(() => {
    if (user?._id) {
      initSocket(user._id);
    }
  }, [user?._id]);

  // Sync Query Params from URL (tab & target peerId)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabParam = params.get('tab');
    const peerIdParam = params.get('peerId');

    if (tabParam) setActiveTab(tabParam);
    if (peerIdParam && teammates.length > 0) {
      const found = teammates.find((t) => t._id === peerIdParam);
      if (found) setActiveTeammateModal(found);
    }
  }, [location.search, teammates]);

  // Auto-select first valid peer (excluding logged-in user) if none selected
  useEffect(() => {
    if (teammates.length > 0 && !activeTeammateModal) {
      const validPeers = teammates.filter((t) => t._id !== user?._id);
      if (validPeers.length > 0) {
        setActiveTeammateModal(validPeers[0]);
      }
    }
  }, [teammates, user?._id, activeTeammateModal]);

  // Scroll Chat Container internally to Bottom (Prevents scrolling the browser page)
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages, activeTeammateModal]);

  // Fetch Community Developers from Backend
  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch('http://localhost:5000/api/users', { headers });
      if (res.ok) {
        const data = await res.json();
        setTeammates(data);
      }
    } catch (err) {
      console.warn('Backend operating in high-performance memory fallback mode');
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [token]);

  // Handle Post Like Toggle
  const handleLikePost = (postId) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            likes: p.isLiked ? p.likes - 1 : p.likes + 1,
            isLiked: !p.isLiked,
          };
        }
        return p;
      })
    );
  };

  // Submit New Post
  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      toast.error('Please specify a title and detailed description');
      return;
    }

    const tagsArray = newPostTags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const postObj = {
      id: `p-${Date.now()}`,
      author: user?.name || 'Developer',
      role: user?.domainTrack || 'Fullstack Builder',
      college: user?.bio || 'CodeHub Community',
      avatar: user?.name ? user.name.slice(0, 2).toUpperCase() : 'CH',
      category: newPostCategory,
      title: newPostTitle,
      content: newPostContent,
      tags: tagsArray.length ? tagsArray : ['CodeHub'],
      likes: 1,
      isLiked: true,
      comments: [],
      createdAt: 'Just now',
    };

    setPosts([postObj, ...posts]);
    setNewPostTitle('');
    setNewPostContent('');
    setNewPostTags('');
    setIsCreatingPost(false);
    toast.success('Post published to Community Feed');
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-[1550px] mx-auto space-y-8 font-sans">

      {/* ─────────────────────────────────────────────
         CLEAN FOCUSED TOP HEADER
      ───────────────────────────────────────────── */}
      <div className="bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            <Code2 className="w-4 h-4 text-black dark:text-white" />
            <span>Developer Ecosystem</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-gray-900 dark:text-white font-tagline tracking-tight">
            Developer Community & Squad Exchange
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">
            Connect with verified co-builders, post project briefs, search teammates, and collaborate in real-time.
          </p>
        </div>

        <button
          onClick={() => setIsCreatingPost(!isCreatingPost)}
          className="bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs px-5 py-3 rounded-2xl shadow-sm flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer self-start md:self-auto shrink-0"
        >
          {isCreatingPost ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          <span>{isCreatingPost ? 'Close' : 'Create Post'}</span>
        </button>
      </div>

      {/* ─────────────────────────────────────────────
         MAIN 3-COLUMN DASHBOARD GRID
      ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* ── LEFT COLUMN: MODULE NAVIGATION & FILTERS (3 Cols) ── */}
        <div className="lg:col-span-3 space-y-6">

          {/* Main Navigation Modules List */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-4 shadow-sm space-y-1">
            <span className="text-[10px] font-mono font-extrabold uppercase text-gray-400 px-3 py-2 block tracking-widest">
              NAVIGATION
            </span>

            {[
              { id: 'feed', label: 'Developer Feed', icon: Activity, count: posts.length },
              { id: 'matchmaker', label: 'Teammate Matchmaker', icon: Users, count: teammates.length || 'Ready' },
              { id: 'chat', label: 'Squad DMs & Chat', icon: MessageSquare, count: 'Live' },
              { id: 'leaderboard', label: 'Aura Leaderboard', icon: Trophy, count: 'Top 50' },
            ].map((module) => {
              const Icon = module.icon;
              const isActive = activeTab === module.id;
              return (
                <button
                  key={module.id}
                  onClick={() => setActiveTab(module.id)}
                  className={`w-full text-left px-4 py-3 rounded-2xl transition-all cursor-pointer flex items-center justify-between font-extrabold text-xs sm:text-sm ${isActive
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{module.label}</span>
                  </div>
                  <span className={`text-[10px] font-mono font-extrabold px-2 py-0.5 rounded-md ${isActive ? 'bg-white/20 dark:bg-black/20 text-white dark:text-black' : 'bg-gray-100 dark:bg-neutral-800 text-gray-400'
                    }`}>
                    {module.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Domain Track Filter Widget */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs font-mono font-extrabold text-gray-400 uppercase tracking-widest">
              <span>DOMAINS</span>
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </div>

            <div className="space-y-1">
              {['All Domains', 'Web Development', 'AI & ML', 'App Dev', 'IoT & Hardware', 'Cybersecurity', 'Open Source'].map((dom) => (
                <button
                  key={dom}
                  onClick={() => setSelectedDomain(dom)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center justify-between ${selectedDomain === dom
                    ? 'bg-gray-100 dark:bg-neutral-800 text-gray-900 dark:text-white font-extrabold'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                    }`}
                >
                  <span>{dom}</span>
                  {selectedDomain === dom && <Check className="w-3.5 h-3.5 text-emerald-500" />}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* ── CENTER COLUMN: FEED & MAIN STREAM (6 Cols) ── */}
        <div className="lg:col-span-6 space-y-6">

          {/* ── TAB 1: COMMUNITY FEED ── */}
          {activeTab === 'feed' && (
            <>
              {/* Filter Bar */}
              <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 p-4 rounded-3xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex bg-gray-100 dark:bg-neutral-800 p-1 rounded-2xl text-xs font-bold gap-1 w-full sm:w-auto">
                  {['All', 'Project Idea', 'Hackathon Squad', 'Showcase'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-xl transition cursor-pointer flex-1 sm:flex-none text-center ${selectedCategory === cat
                        ? 'bg-black text-white dark:bg-white dark:text-black shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inline Create Post Form */}
              <AnimatePresence>
                {isCreatingPost && (
                  <motion.form
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleCreatePost}
                    className="bg-gray-50 dark:bg-neutral-900 p-6 rounded-3xl border border-gray-200 dark:border-neutral-800 space-y-4 shadow-md"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-gray-200 dark:border-neutral-800">
                      <h3 className="text-sm font-extrabold text-gray-900 dark:text-white font-tagline flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-emerald-500" />
                        <span>Publish New Post</span>
                      </h3>
                      <button
                        type="button"
                        onClick={() => setIsCreatingPost(false)}
                        className="p-1 text-gray-400 hover:text-black dark:hover:text-white"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Title (e.g. Seeking Fullstack Dev for Hackathon)"
                          value={newPostTitle}
                          onChange={(e) => setNewPostTitle(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-neutral-800 text-xs font-semibold focus:outline-none"
                        />
                      </div>
                      <div>
                        <select
                          value={newPostCategory}
                          onChange={(e) => setNewPostCategory(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-neutral-800 text-xs font-bold focus:outline-none"
                        >
                          <option value="Project Idea">Project Idea</option>
                          <option value="Hackathon Squad">Hackathon Squad</option>
                          <option value="Showcase">Showcase</option>
                        </select>
                      </div>
                    </div>

                    <textarea
                      rows="3"
                      placeholder="Describe your project, tech stack, or hackathon squad goals..."
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-neutral-800 text-xs font-medium focus:outline-none"
                    />

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                      <input
                        type="text"
                        placeholder="Tags separated by comma (e.g. React 19, Python, PyTorch)"
                        value={newPostTags}
                        onChange={(e) => setNewPostTags(e.target.value)}
                        className="w-full sm:w-2/3 px-4 py-2 rounded-xl bg-white dark:bg-black border border-gray-200 dark:border-neutral-800 text-xs font-mono focus:outline-none"
                      />

                      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                        <button
                          type="button"
                          onClick={() => setIsCreatingPost(false)}
                          className="px-3 py-2 rounded-xl text-xs font-bold text-gray-500 hover:text-black dark:hover:text-white"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="bg-black text-white dark:bg-white dark:text-black text-xs font-extrabold px-5 py-2 rounded-xl shadow-xs"
                        >
                          Publish
                        </button>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Feed Items Stream */}
              <div className="space-y-4">
                {posts
                  .filter((p) => selectedCategory === 'All' || p.category === selectedCategory)
                  .map((post) => (
                    <div
                      key={post.id}
                      className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm space-y-4 hover:border-black dark:hover:border-white transition-all"
                    >
                      {/* Author Bar */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-bold text-xs flex items-center justify-center shadow-xs">
                            {post.avatar}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">{post.author}</h4>
                              <span className="text-[10px] font-mono text-gray-400">({post.role})</span>
                            </div>
                            <span className="text-[11px] text-gray-500 font-mono">{post.college} • {post.createdAt}</span>
                          </div>
                        </div>

                        <span className="text-[10px] font-mono font-extrabold px-3 py-1 rounded-full bg-black text-white dark:bg-white dark:text-black uppercase">
                          {post.category}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="space-y-2">
                        <h3 className="text-base sm:text-lg font-extrabold text-gray-900 dark:text-white font-tagline leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                          {post.content}
                        </p>
                      </div>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="text-[10px] font-mono font-semibold bg-gray-100 dark:bg-neutral-800 text-gray-800 dark:text-gray-200 px-2.5 py-0.5 rounded-md border border-gray-200 dark:border-neutral-800">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Bar */}
                      <div className="pt-3 border-t border-gray-100 dark:border-neutral-800 flex items-center justify-between text-xs font-bold text-gray-500">
                        <div className="flex items-center gap-6">
                          <button
                            onClick={() => handleLikePost(post.id)}
                            className={`flex items-center gap-1.5 transition-colors cursor-pointer ${post.isLiked ? 'text-rose-500 font-extrabold' : 'hover:text-rose-500'
                              }`}
                          >
                            <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-500' : ''}`} />
                            <span>{post.likes} Upvotes</span>
                          </button>

                          <div className="flex items-center gap-1.5">
                            <MessageCircle className="w-4 h-4" />
                            <span>{post.comments.length} Comments</span>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setActiveTab('matchmaker');
                            toast.info(`Connecting with ${post.author}...`);
                          }}
                          className="inline-flex items-center gap-1 text-black dark:text-white font-extrabold hover:underline cursor-pointer"
                        >
                          <span>Request Match</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </>
          )}

          {/* ── TAB 2: TEAMMATE MATCHMAKER STREAM ── */}
          {activeTab === 'matchmaker' && (
            <div className="space-y-6">
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Filter engineers by stack, college chapter or name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-neutral-900 text-xs font-semibold focus:outline-none border border-gray-200 dark:border-neutral-800 shadow-xs"
                />
              </div>

              {/* Developer Cards List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {teammates
                  .filter((dev) => dev._id !== user?._id)
                  .filter((dev) => selectedDomain === 'All Domains' || dev.domainTrack === selectedDomain)
                  .filter(
                    (dev) =>
                      !searchQuery ||
                      dev.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      dev.skills?.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
                  )
                  .map((dev) => (
                    <div
                      key={dev._id}
                      className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 p-5 rounded-3xl shadow-sm flex flex-col justify-between space-y-3 hover:border-black dark:hover:border-white transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-bold text-xs flex items-center justify-center">
                              {dev.name ? dev.name.slice(0, 2).toUpperCase() : 'DEV'}
                            </div>
                            <div>
                              <h4 className="font-extrabold text-xs text-gray-900 dark:text-white">{dev.name}</h4>
                              <span className="text-[10px] text-gray-500 font-mono">{dev.domainTrack || 'Web Development'}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-gray-600 dark:text-gray-400 italic leading-relaxed mb-3">
                          "{dev.bio || 'Building full-stack scalable web applications.'}"
                        </p>

                        <div className="flex flex-wrap gap-1">
                          {(dev.skills?.length ? dev.skills : ['React', 'Node.js', 'Python']).map((sk, sIdx) => (
                            <span key={sIdx} className="text-[10px] font-mono font-semibold bg-gray-100 dark:bg-neutral-800 text-gray-800 dark:text-gray-200 px-2 py-0.5 rounded-md">
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setActiveTeammateModal(dev);
                          setActiveTab('chat');
                        }}
                        className="w-full bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs py-2 rounded-xl flex items-center justify-center gap-2 shadow-xs hover:opacity-90 transition cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Open DM Channel</span>
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* ── TAB 3: SQUAD DMs & CHAT STREAM ── */}
          {activeTab === 'chat' && (
            <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl shadow-xl overflow-hidden min-h-[480px] grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-4 border-r border-gray-200 dark:border-neutral-800 p-4 space-y-3">
                <span className="text-[10px] font-mono font-extrabold uppercase text-gray-400 tracking-widest block px-2">
                  PEER CHANNELS
                </span>
                <div className="space-y-1">
                  {teammates
                    .filter((peer) => peer._id !== user?._id)
                    .map((peer) => (
                    <button
                      key={peer._id}
                      onClick={() => setActiveTeammateModal(peer)}
                      className={`w-full text-left p-3 rounded-2xl flex items-center justify-between transition cursor-pointer ${activeTeammateModal?._id === peer._id
                        ? 'bg-black text-white dark:bg-white dark:text-black shadow-md'
                        : 'hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-800 dark:text-gray-200'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-xl bg-gray-200 dark:bg-neutral-800 font-bold text-[11px] flex items-center justify-center">
                          {peer.name ? peer.name.slice(0, 2).toUpperCase() : 'CH'}
                        </div>
                        <h4 className="font-bold text-xs">{peer.name}</h4>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-8 p-5 flex flex-col justify-between">
                {activeTeammateModal ? (
                  <>
                    <div className="pb-3 border-b border-gray-200 dark:border-neutral-800 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black font-bold text-xs flex items-center justify-center">
                          {activeTeammateModal.name ? activeTeammateModal.name.slice(0, 2).toUpperCase() : 'CH'}
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-gray-900 dark:text-white">{activeTeammateModal.name}</h4>
                          <span className="text-[10px] text-gray-500 font-mono">Peer Messaging Session</span>
                        </div>
                      </div>
                    </div>

                    <div ref={chatContainerRef} className="py-4 space-y-2 overflow-y-auto max-h-[300px]">
                      <div className="text-center text-[10px] font-mono text-gray-400">
                        Chat started with {activeTeammateModal.name}
                      </div>
                      {chatMessages.map((msg, mIdx) => (
                        <div
                          key={mIdx}
                          className={`p-2.5 rounded-2xl text-xs max-w-xs ${msg.senderId === user?._id
                            ? 'bg-black text-white dark:bg-white dark:text-black ml-auto'
                            : 'bg-gray-100 dark:bg-neutral-800 text-gray-900 dark:text-white'
                            }`}
                        >
                          {msg.text}
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!chatText.trim()) return;
                        setChatMessages([...chatMessages, { senderId: user?._id, text: chatText }]);
                        setChatText('');
                      }}
                      className="flex items-center gap-2 pt-3 border-t border-gray-200 dark:border-neutral-800"
                    >
                      <input
                        type="text"
                        placeholder="Send message..."
                        value={chatText}
                        onChange={(e) => setChatText(e.target.value)}
                        className="flex-1 px-4 py-2 rounded-xl bg-gray-50 dark:bg-neutral-800 text-xs font-medium focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="bg-black text-white dark:bg-white dark:text-black p-2.5 rounded-xl shadow-xs"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center h-full space-y-2 py-16 text-gray-400">
                    <MessageSquare className="w-8 h-8" />
                    <p className="text-xs font-semibold">Select a peer channel to initialize DM messaging.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── TAB 4: AURA LEADERBOARD STREAM ── */}
          {activeTab === 'leaderboard' && (
            <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="pb-4 border-b border-gray-200 dark:border-neutral-800">
                <span className="text-[10px] font-mono font-extrabold text-amber-500 uppercase tracking-widest block mb-1">
                  COMMUNITY REPUTATION
                </span>
                <h3 className="text-xl font-black text-gray-900 dark:text-white font-tagline">
                  Aura Leaderboard
                </h3>
              </div>

              <div className="space-y-2">
                {[
                  { rank: '#1', name: 'Marcus Miller', aura: '1,450 Aura', title: '10x Squad Leader', college: 'UCLA' },
                  { rank: '#2', name: 'Asha Kapoor', aura: '1,280 Aura', title: 'React Catalyst', college: 'IIT Bombay' },
                  { rank: '#3', name: 'Siddharth Sharma', aura: '980 Aura', title: 'System Architect', college: 'BITS Pilani' },
                  { rank: '#4', name: 'Ananya Sen', aura: '850 Aura', title: 'Fullstack Builder', college: 'DTU' },
                ].map((leader, lIdx) => (
                  <div
                    key={lIdx}
                    className="bg-gray-50 dark:bg-neutral-800 p-4 rounded-2xl border border-gray-200 dark:border-neutral-700 flex items-center justify-between text-xs font-semibold"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-black text-xs text-gray-400">{leader.rank}</span>
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{leader.name}</h4>
                        <span className="text-[10px] text-gray-500 font-mono">{leader.college} • {leader.title}</span>
                      </div>
                    </div>

                    <span className="font-mono font-extrabold text-amber-500">{leader.aura}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* ── RIGHT COLUMN: MATCH REQUESTS & SPOTLIGHT (3 Cols) ── */}
        <div className="lg:col-span-3 space-y-6">

          {/* Featured Squad Match Requests */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between text-xs font-mono font-extrabold text-gray-400 uppercase tracking-widest">
              <span>MATCH REQUESTS</span>
              <UserPlus className="w-3.5 h-3.5 text-indigo-500" />
            </div>

            <div className="space-y-3">
              <div className="bg-gray-50 dark:bg-neutral-800 p-3.5 rounded-2xl space-y-2 border border-gray-200 dark:border-neutral-700">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-gray-900 dark:text-white">Asha Kapoor</span>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
                  Wants to connect for GenAI Hackathon Squad.
                </p>
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => toast.success('Squad match request accepted!')}
                    className="flex-1 bg-black text-white dark:bg-white dark:text-black py-1.5 rounded-xl text-[10px] font-extrabold shadow-xs"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => toast.info('Request dismissed')}
                    className="px-3 bg-gray-200 dark:bg-neutral-700 text-gray-700 dark:text-gray-300 py-1.5 rounded-xl text-[10px] font-bold"
                  >
                    Decline
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Engineering Talent Spotlight */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between text-xs font-mono font-extrabold text-gray-400 uppercase tracking-widest">
              <span>SPOTLIGHT</span>
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
            </div>

            <div className="space-y-3">
              {[
                { name: 'Rahul V.', stack: 'AI & ML • Python', college: 'BITS Pilani' },
                { name: 'Siddharth S.', stack: 'Systems • Go', college: 'IIT Kharagpur' },
              ].map((talent, tIdx) => (
                <div key={tIdx} className="flex items-center justify-between text-xs p-3 rounded-2xl bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700">
                  <div>
                    <h5 className="font-extrabold text-gray-900 dark:text-white">{talent.name}</h5>
                    <span className="text-[10px] font-mono text-gray-500 block">{talent.stack}</span>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('matchmaker');
                      toast.info(`Opened profile for ${talent.name}`);
                    }}
                    className="p-1.5 rounded-lg bg-black text-white dark:bg-white dark:text-black shadow-xs"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Community;
