import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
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
  Paperclip,
  FileText,
  Download,
  Trash2,
  CheckCheck,
  Hash,
  Lock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useAppStore } from '../../store/useAppStore';
import { useSocketStore } from '../../store/useSocketStore';

const GithubIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const Community = () => {
  const location = useLocation();
  const { user, token } = useAppStore();
  const { socket, onlineUsers, initSocket, joinRoom, sendMessage } = useSocketStore();

  // Active Tab: 'feed', 'matchmaker', 'chat', 'leaderboard'
  const [activeTab, setActiveTab] = useState('feed');

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDomain, setSelectedDomain] = useState('All Domains');

  // Community Posts Data (Fetched live from MongoDB)
  const [posts, setPosts] = useState([]);

  // Create Post Form State
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Project Idea');
  const [newPostTags, setNewPostTags] = useState('');

  // Teammates & Developers List State
  const [teammates, setTeammates] = useState([]);
  const [, setLoadingUsers] = useState(true);
  const [activeTeammateModal, setActiveTeammateModal] = useState(null);

  // Direct Messaging & Attachments State
  const [chatMessages, setChatMessages] = useState([]);
  const [chatText, setChatText] = useState('');
  const [chatAttachment, setChatAttachment] = useState(null);
  const [dmSearchQuery, setDmSearchQuery] = useState('');
  const [isPeerTyping, setIsPeerTyping] = useState(false);
  const fileInputRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Inline Post Commenting State
  const [expandedComments, setExpandedComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});

  // Initialize Socket Connection
  useEffect(() => {
    if (user?._id) {
      initSocket(user._id);
    }
  }, [user?._id]);

  // Join Peer Room & Listen for Incoming Real-Time Messages over Socket.IO
  useEffect(() => {
    if (!socket || !activeTeammateModal?._id || !user?._id) return;
    const roomId = [String(user._id), String(activeTeammateModal._id)].sort().join('_');
    joinRoom(roomId);

    const handleReceiveMessage = (msgData) => {
      if (msgData.roomId === roomId) {
        setChatMessages((prev) => [...prev, msgData]);
      }
    };

    socket.on('receive_message', handleReceiveMessage);
    return () => {
      socket.off('receive_message', handleReceiveMessage);
    };
  }, [socket, activeTeammateModal?._id, user?._id]);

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

  // Auto-select first matched teammate if none selected
  useEffect(() => {
    const matched = teammates.filter((t) => t._id !== user?._id && t.relationship === 'friends');
    if (matched.length > 0) {
      if (
        !activeTeammateModal ||
        (!matched.some((m) => m._id === activeTeammateModal._id) &&
          activeTeammateModal.relationship !== 'friends')
      ) {
        setActiveTeammateModal(matched[0]);
      }
    } else if (!activeTeammateModal) {
      setActiveTeammateModal(null);
    }
  }, [teammates, user?._id]);

  // Scroll Chat Container internally to Bottom (Prevents scrolling the browser page)
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages, activeTeammateModal]);

  // Fetch Real Posts from MongoDB Backend
  const fetchPosts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/posts');
      if (res.ok) {
        const data = await res.json();
        const formatted = data.map((p) => {
          const userLiked = p.likes?.some((id) =>
            typeof id === 'string' ? id === user?._id : id?._id === user?._id
          );
          return {
            id: p._id,
            _id: p._id,
            author: p.authorName || p.author?.name || 'Developer',
            role: p.authorRole || p.author?.domainTrack || 'Fullstack Builder',
            college: p.college || p.author?.bio || 'CodeHub Member',
            avatar: (p.authorName || p.author?.name || 'CH').slice(0, 2).toUpperCase(),
            category: p.category || 'Project Idea',
            title: p.title,
            content: p.content,
            tags: p.tags?.length ? p.tags : ['CodeHub'],
            likes: p.likes?.length || 0,
            isLiked: userLiked,
            comments: p.comments || [],
            createdAt: p.createdAt ? new Date(p.createdAt).toLocaleDateString() : 'Recently',
          };
        });
        setPosts(formatted);
      }
    } catch (err) {
      console.warn('Backend posts fetch error:', err.message);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [user?._id]);

  // Fetch Message History for Active Peer Channel from Database
  useEffect(() => {
    const fetchChatMessages = async () => {
      if (!token || !activeTeammateModal?._id) return;
      try {
        const res = await fetch(
          `http://localhost:5000/api/users/messages/${activeTeammateModal._id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (res.ok) {
          const data = await res.json();
          const formatted = data.map((m) => ({
            senderId: m.sender?._id || m.sender,
            text: m.text,
            attachmentUrl: m.attachmentUrl || '',
            attachmentName: m.attachmentName || '',
            createdAt: m.createdAt,
          }));
          setChatMessages(formatted);
        }
      } catch (err) {
        console.warn('Chat history fetch error:', err.message);
      }
    };
    fetchChatMessages();
  }, [activeTeammateModal?._id, token]);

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
    } catch {
      console.warn('Backend operating in high-performance memory fallback mode');
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [token]);

  // Handle Post Like Toggle on MongoDB
  const handleLikePost = async (postId) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            likes: p.isLiked ? Math.max(0, p.likes - 1) : p.likes + 1,
            isLiked: !p.isLiked,
          };
        }
        return p;
      })
    );

    if (token) {
      try {
        await fetch(`http://localhost:5000/api/posts/${postId}/like`, {
          method: 'PUT',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        console.warn('Failed to sync post like to backend');
      }
    }
  };

  // Submit New Post to MongoDB
  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      toast.error('Please specify a title and detailed description');
      return;
    }

    const tagsArray = newPostTags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch('http://localhost:5000/api/posts', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          title: newPostTitle,
          content: newPostContent,
          category: newPostCategory,
          tags: tagsArray,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success('Post published to Community Feed');
        setNewPostTitle('');
        setNewPostContent('');
        setNewPostTags('');
        setIsCreatingPost(false);
        fetchPosts();
      } else {
        toast.error(data.message || 'Failed to publish post');
      }
    } catch (err) {
      console.error('Create post error:', err);
      toast.error('Error connecting to backend API');
    }
  };
  // Request / Accept / Decline Squad Match Requests via MongoDB API
  const handleRequestMatch = async (targetUserId, targetName) => {
    if (!token) {
      toast.error('Please log in to send squad match requests');
      return;
    }
    try {
      const res = await fetch(`http://localhost:5000/api/users/request-connect/${targetUserId}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        toast.success(`Squad match request sent to ${targetName}!`);
        fetchUsers();
      } else {
        const errData = await res.json();
        toast.error(errData.message || 'Failed to send request');
      }
    } catch {
      toast.error('Error connecting to match API');
    }
  };

  const handleAcceptMatch = async (requesterId, requesterName) => {
    if (!token) return;
    try {
      const res = await fetch(`http://localhost:5000/api/users/accept-request/${requesterId}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        toast.success(`Match request accepted! You are now connected with ${requesterName}.`);
        fetchUsers();
      }
    } catch {
      toast.error('Error accepting match request');
    }
  };

  const handleDeclineMatch = async (requesterId) => {
    if (!token) return;
    try {
      const res = await fetch(`http://localhost:5000/api/users/decline-request/${requesterId}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        toast.info('Match request declined.');
        fetchUsers();
      }
    } catch {
      toast.error('Error declining match request');
    }
  };

  // Handle Inline Post Commenting
  const handleAddComment = async (e, postId) => {
    e.preventDefault();
    const text = commentInputs[postId]?.trim();
    if (!text) return;

    const commentObj = {
      authorName: user?.name || 'Developer',
      text,
      createdAt: new Date(),
    };

    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return { ...p, comments: [...(p.comments || []), commentObj] };
        }
        return p;
      })
    );

    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));

    if (token) {
      try {
        await fetch(`http://localhost:5000/api/posts/${postId}/comment`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ text }),
        });
        toast.success('Comment added');
      } catch {
        console.warn('Failed to save comment');
      }
    }
  };

  // Handle Chat File Attachment Selection
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be under 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setChatAttachment({
        url: reader.result,
        name: file.name,
        type: file.type,
      });
      toast.success(`Attached ${file.name}`);
    };
    reader.readAsDataURL(file);
  };

  // Handle DM Chat Submit with File Attachments
  const handleSendChatMessage = async (e) => {
    e.preventDefault();
    if (!chatText.trim() && !chatAttachment) return;

    if (!activeTeammateModal || activeTeammateModal.relationship !== 'friends') {
      toast.error('Direct messaging is allowed only for matched teammates');
      return;
    }

    const textToSend = chatText.trim();
    const attachmentToSend = chatAttachment;
    setChatText('');
    setChatAttachment(null);

    const roomId = activeTeammateModal?._id && user?._id
      ? [String(user._id), String(activeTeammateModal._id)].sort().join('_')
      : 'default_room';

    const msgObj = {
      roomId,
      senderId: user?._id || 'guest_user',
      text: textToSend,
      attachmentUrl: attachmentToSend?.url || '',
      attachmentName: attachmentToSend?.name || '',
      timestamp: new Date().toISOString(),
    };

    setChatMessages((prev) => [...prev, msgObj]);
    sendMessage(msgObj);

    if (token && activeTeammateModal?._id) {
      try {
        await fetch(`http://localhost:5000/api/users/messages/${activeTeammateModal._id}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            text: textToSend,
            attachmentUrl: attachmentToSend?.url || '',
            attachmentName: attachmentToSend?.name || '',
          }),
        });
      } catch {
        console.warn('Failed to persist DM message with attachment');
      }
    }

    // Interactive simulated peer reply for sample peers or offline testing
    if (activeTeammateModal && (activeTeammateModal.isSample || !token || !activeTeammateModal.email)) {
      setIsPeerTyping(true);
      setTimeout(() => {
        setIsPeerTyping(false);
        const replies = [
          `Hey! Thanks for connecting. Excited to collaborate on our squad sprint!`,
          `Checked out what you sent. Looks solid—let me test this branch locally.`,
          `Awesome ideas! Let's connect on GitHub and push the latest changes.`,
          `Got your note. I'm actively working on our sprint backlog, will review soon!`,
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        const replyObj = {
          roomId,
          senderId: activeTeammateModal._id,
          text: randomReply,
          attachmentUrl: '',
          attachmentName: '',
          timestamp: new Date().toISOString(),
        };
        setChatMessages((prev) => [...prev, replyObj]);
      }, 1400);
    }
  };

  // Matched Teammates for Direct Messaging (Chat is strictly allowed for matched teammates)
  const matchedTeammates = teammates.filter(
    (p) => p._id !== user?._id && p.relationship === 'friends'
  );
  const displayedPeers = matchedTeammates.filter((peer) => {
    if (!dmSearchQuery.trim()) return true;
    const q = dmSearchQuery.toLowerCase();
    return (
      peer.name?.toLowerCase().includes(q) ||
      peer.domainTrack?.toLowerCase().includes(q) ||
      peer.skills?.some((s) => s.toLowerCase().includes(q))
    );
  });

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
              {
                id: 'chat',
                label: 'Squad DMs & Chat',
                icon: MessageSquare,
                count: matchedTeammates.length > 0 ? `${matchedTeammates.length} Matched` : 'Teammates Only',
              },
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

        {/* ── CENTER COLUMN: FEED & MAIN STREAM (6 Cols, or 9 Cols in DM Chat Mode) ── */}
        <div className={`${activeTab === 'chat' ? 'lg:col-span-9' : 'lg:col-span-6'} space-y-6 transition-all duration-300`}>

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

                          <button
                            onClick={() =>
                              setExpandedComments((prev) => ({
                                ...prev,
                                [post.id]: !prev[post.id],
                              }))
                            }
                            className={`flex items-center gap-1.5 transition-colors cursor-pointer ${expandedComments[post.id] ? 'text-indigo-500 font-extrabold' : 'hover:text-indigo-500'}`}
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>{post.comments.length} Comments</span>
                          </button>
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

                      {/* Inline Post Comments Section */}
                      {expandedComments[post.id] && (
                        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-neutral-800 space-y-3">
                          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                            {post.comments && post.comments.length > 0 ? (
                              post.comments.map((c, cIdx) => (
                                <div key={cIdx} className="bg-gray-50 dark:bg-neutral-800 p-2.5 rounded-xl text-xs space-y-0.5 border border-gray-200 dark:border-neutral-700">
                                  <div className="flex items-center justify-between font-bold text-[11px] text-gray-900 dark:text-white">
                                    <span>{c.authorName || 'Developer'}</span>
                                    <span className="text-[9px] font-mono text-gray-400">
                                      {c.createdAt ? new Date(c.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
                                    </span>
                                  </div>
                                  <p className="text-gray-600 dark:text-gray-300 text-xs leading-normal font-sans">{c.text}</p>
                                </div>
                              ))
                            ) : (
                              <p className="text-[11px] text-gray-400 italic">No comments yet. Start the conversation!</p>
                            )}
                          </div>

                          <form onSubmit={(e) => handleAddComment(e, post.id)} className="flex items-center gap-2">
                            <input
                              type="text"
                              placeholder="Write an inline comment..."
                              value={commentInputs[post.id] || ''}
                              onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                              className="flex-1 px-3 py-2 rounded-xl bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 text-xs focus:outline-none"
                            />
                            <button type="submit" className="bg-black text-white dark:bg-white dark:text-black px-3 py-2 rounded-xl text-xs font-bold shadow-xs cursor-pointer">
                              Reply
                            </button>
                          </form>
                        </div>
                      )}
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

                      <div className="flex items-center gap-2 pt-1">
                        {dev.relationship === 'friends' ? (
                          <>
                            <button
                              onClick={() => {
                                setActiveTeammateModal(dev);
                                setActiveTab('chat');
                              }}
                              className="flex-1 bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-xs hover:opacity-90 transition cursor-pointer"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span>Chat with Teammate</span>
                            </button>
                            <span className="px-3 py-2 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-xl text-xs font-bold flex items-center gap-1 shrink-0">
                              <Check className="w-3 h-3" />
                              <span>Matched</span>
                            </span>
                          </>
                        ) : dev.relationship === 'pending_sent' ? (
                          <div className="flex-1 bg-gray-100 dark:bg-neutral-800 text-gray-500 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                            <span>Match Request Sent</span>
                          </div>
                        ) : dev.relationship === 'pending_received' ? (
                          <>
                            <button
                              onClick={() => handleAcceptMatch(dev._id, dev.name)}
                              className="flex-1 bg-emerald-500 text-white font-extrabold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow-xs hover:bg-emerald-600 transition cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Accept Match</span>
                            </button>
                            <button
                              onClick={() => handleDeclineMatch(dev._id)}
                              className="px-3 py-2.5 bg-gray-100 dark:bg-neutral-800 text-gray-500 hover:text-rose-500 rounded-xl text-xs font-bold transition cursor-pointer"
                            >
                              Decline
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => handleRequestMatch(dev._id, dev.name)}
                            className="flex-1 bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-xs hover:opacity-90 transition cursor-pointer"
                          >
                            <UserPlus className="w-3.5 h-3.5" />
                            <span>Send Match Request</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* ── TAB 3: SQUAD DMs & CHAT STREAM ── */}
          {activeTab === 'chat' && (
            <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[640px]">

              {/* ─── LEFT SIDEBAR: Peer Channel List (4 Cols) ─── */}
              <div className="md:col-span-4 border-r border-gray-200 dark:border-neutral-800 flex flex-col bg-gray-50/50 dark:bg-neutral-900/50">

                {/* Sidebar Header */}
                <div className="p-4 border-b border-gray-100 dark:border-neutral-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-extrabold uppercase text-gray-400 tracking-widest block">
                        DIRECT MESSAGES
                      </span>
                      <span className="text-xs font-black font-tagline text-gray-900 dark:text-white">
                        {matchedTeammates.length} Matched {matchedTeammates.length === 1 ? 'Teammate' : 'Teammates'}
                      </span>
                    </div>

                    <button
                      onClick={() => setActiveTab('matchmaker')}
                      className="px-2.5 py-1.5 rounded-xl bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition cursor-pointer text-[11px] font-extrabold flex items-center gap-1.5 shadow-xs"
                      title="Find and match new teammates"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Match</span>
                    </button>
                  </div>

                  {/* Working Search across Matched Teammates */}
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={dmSearchQuery}
                      onChange={(e) => setDmSearchQuery(e.target.value)}
                      placeholder="Search matched teammates..."
                      className="w-full pl-8 pr-8 py-2 rounded-xl bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 text-xs text-gray-900 dark:text-white font-medium focus:outline-none placeholder:text-gray-400 shadow-xs"
                    />
                    {dmSearchQuery && (
                      <button
                        onClick={() => setDmSearchQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black dark:hover:text-white p-0.5 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Peer List */}
                <div className="flex-1 overflow-y-auto py-2 space-y-1 px-2">
                  {displayedPeers.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-14 text-center px-4 space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                        <Lock className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-gray-800 dark:text-gray-200">
                          {dmSearchQuery ? 'No matching teammates' : 'No Matched Teammates Yet'}
                        </p>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400 max-w-[210px] leading-relaxed">
                          {dmSearchQuery
                            ? 'Try searching by a different name or technology.'
                            : 'Chat is unlocked only after teammates match mutually. Connect with peers in the matchmaker to start chatting!'}
                        </p>
                      </div>
                      {!dmSearchQuery && (
                        <button
                          onClick={() => setActiveTab('matchmaker')}
                          className="mt-1 px-3.5 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-bold hover:opacity-90 transition cursor-pointer flex items-center gap-1.5 shadow-xs"
                        >
                          <UserPlus className="w-3.5 h-3.5" />
                          <span>Find Squadmates</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    displayedPeers.map((peer) => {
                      const isActive = activeTeammateModal?._id === peer._id;
                      const isOnline = onlineUsers?.includes(peer._id) || peer.isOnline;
                      const isFriend = peer.relationship === 'friends';

                      return (
                        <button
                          key={peer._id}
                          onClick={() => setActiveTeammateModal(peer)}
                          className={`w-full text-left px-3 py-2.5 rounded-2xl flex items-center gap-3 transition-all cursor-pointer group ${
                            isActive
                              ? 'bg-black text-white dark:bg-white dark:text-black shadow-md'
                              : 'hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-800 dark:text-gray-200'
                          }`}
                        >
                          {/* Avatar with online dot */}
                          <div className="relative shrink-0">
                            <div
                              className={`w-10 h-10 rounded-2xl font-bold text-xs flex items-center justify-center ${
                                isActive
                                  ? 'bg-white/20 text-white dark:bg-black/20 dark:text-black'
                                  : 'bg-gray-200 dark:bg-neutral-700 text-gray-800 dark:text-gray-200'
                              }`}
                            >
                              {peer.name ? peer.name.slice(0, 2).toUpperCase() : 'CH'}
                            </div>
                            <span
                              className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 ${
                                isActive
                                  ? 'border-black dark:border-white'
                                  : 'border-white dark:border-neutral-900'
                              } ${isOnline ? 'bg-emerald-400' : 'bg-gray-300 dark:bg-neutral-600'}`}
                            />
                          </div>

                          {/* Name + last message preview */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-xs truncate">{peer.name}</span>
                              {isFriend && (
                                <span
                                  className={`text-[9px] font-mono px-1.5 py-0.2 rounded-md ${
                                    isActive
                                      ? 'bg-white/20 text-white dark:bg-black/20 dark:text-black'
                                      : 'bg-emerald-500/10 text-emerald-500'
                                  }`}
                                >
                                  Matched
                                </span>
                              )}
                            </div>
                            <p
                              className={`text-[10px] truncate mt-0.5 font-mono ${
                                isActive
                                  ? 'text-white/70 dark:text-black/70'
                                  : 'text-gray-500 dark:text-gray-400'
                              }`}
                            >
                              {peer.domainTrack || 'Fullstack Dev'}
                            </p>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Sidebar footer */}
                <div className="p-3 border-t border-gray-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-2">
                  <button
                    onClick={() => setActiveTab('matchmaker')}
                    className="w-full py-2 px-3 rounded-xl border border-dashed border-gray-200 dark:border-neutral-700 text-xs font-bold text-gray-500 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Match More Teammates</span>
                  </button>
                  {user && (
                    <div className="flex items-center gap-2.5 pt-1">
                      <div className="relative shrink-0">
                        <div className="w-7 h-7 rounded-xl bg-black dark:bg-white text-white dark:text-black font-bold text-[10px] flex items-center justify-center">
                          {user.name?.slice(0, 2).toUpperCase() || 'ME'}
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-white dark:border-neutral-900" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-900 dark:text-white truncate">
                          {user.name}
                        </p>
                        <p className="text-[9px] font-mono text-emerald-500">● Active Workspace</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* ─── RIGHT: Chat Panel (8 Cols) ─── */}
              <div className="md:col-span-8 flex flex-col bg-white dark:bg-neutral-900">
                {activeTeammateModal ? (
                  activeTeammateModal.relationship !== 'friends' ? (
                    <>
                      {/* Locked Chat Header */}
                      <div className="px-6 py-4 border-b border-gray-200 dark:border-neutral-800 flex items-center justify-between bg-white dark:bg-neutral-900">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="w-10 h-10 rounded-2xl bg-gray-200 dark:bg-neutral-700 text-gray-700 dark:text-gray-300 font-bold text-sm flex items-center justify-center shadow-sm">
                              {activeTeammateModal.name ? activeTeammateModal.name.slice(0, 2).toUpperCase() : 'CH'}
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-sm text-gray-900 dark:text-white leading-tight">
                                {activeTeammateModal.name}
                              </h4>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-bold flex items-center gap-1">
                                <Lock className="w-2.5 h-2.5" />
                                <span>Not Matched</span>
                              </span>
                            </div>
                            <p className="text-[10px] font-mono text-gray-400 mt-0.5">
                              {activeTeammateModal.domainTrack || 'Developer'}
                            </p>
                          </div>
                        </div>

                        {activeTeammateModal.githubUsername && (
                          <a
                            href={`https://github.com/${activeTeammateModal.githubUsername}`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-xl bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition cursor-pointer"
                            title={`GitHub: @${activeTeammateModal.githubUsername}`}
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      {/* Locked State Body */}
                      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4 min-h-[420px]">
                        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                          <Lock className="w-7 h-7" />
                        </div>
                        <div className="space-y-1.5 max-w-sm">
                          <h4 className="text-base font-bold text-gray-900 dark:text-white">
                            Chat Restricted to Matched Teammates
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                            Direct messaging with <span className="font-bold text-gray-800 dark:text-gray-200">{activeTeammateModal.name}</span> is restricted. You must be matched teammates before direct messages are permitted.
                          </p>
                        </div>

                        {activeTeammateModal.relationship === 'pending_sent' ? (
                          <div className="px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-400 text-xs font-mono font-bold flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                            <span>Match Request Pending Approval</span>
                          </div>
                        ) : activeTeammateModal.relationship === 'pending_received' ? (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleAcceptMatch(activeTeammateModal._id, activeTeammateModal.name)}
                              className="px-4 py-2.5 rounded-xl bg-emerald-500 text-white text-xs font-bold hover:bg-emerald-600 transition cursor-pointer flex items-center gap-1.5 shadow-xs"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Accept Match & Unlock Chat</span>
                            </button>
                            <button
                              onClick={() => handleDeclineMatch(activeTeammateModal._id)}
                              className="px-3 py-2.5 bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-400 text-xs font-bold hover:text-rose-500 transition cursor-pointer"
                            >
                              Decline
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleRequestMatch(activeTeammateModal._id, activeTeammateModal.name)}
                            className="px-4 py-2.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black text-xs font-extrabold hover:opacity-90 transition cursor-pointer flex items-center gap-2 shadow-xs"
                          >
                            <UserPlus className="w-4 h-4" />
                            <span>Send Teammate Match Request</span>
                          </button>
                        )}
                      </div>

                      {/* Locked Bottom Banner */}
                      <div className="px-6 py-4 border-t border-gray-200 dark:border-neutral-800 bg-gray-50/70 dark:bg-neutral-900/70 flex items-center justify-center gap-2 text-xs font-medium text-gray-500">
                        <Lock className="w-3.5 h-3.5 text-amber-500" />
                        <span>Direct messaging unlocks automatically once mutual match is confirmed</span>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Active Matched Teammate Header */}
                      <div className="px-6 py-4 border-b border-gray-200 dark:border-neutral-800 flex items-center justify-between bg-white dark:bg-neutral-900">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="w-10 h-10 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-bold text-sm flex items-center justify-center shadow-sm">
                              {activeTeammateModal.name ? activeTeammateModal.name.slice(0, 2).toUpperCase() : 'CH'}
                            </div>
                            <span
                              className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-neutral-900 ${
                                onlineUsers?.includes(activeTeammateModal._id) || activeTeammateModal.isOnline
                                  ? 'bg-emerald-400'
                                  : 'bg-gray-300 dark:bg-neutral-600'
                              }`}
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-sm text-gray-900 dark:text-white leading-tight">
                                {activeTeammateModal.name}
                              </h4>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 font-bold">
                                Matched Teammate
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  onlineUsers?.includes(activeTeammateModal._id) || activeTeammateModal.isOnline
                                    ? 'bg-emerald-400'
                                    : 'bg-gray-400'
                                }`}
                              />
                              <span className="text-[10px] font-mono text-gray-400">
                                {onlineUsers?.includes(activeTeammateModal._id) || activeTeammateModal.isOnline
                                  ? 'Active now'
                                  : 'Offline'}
                              </span>
                              {activeTeammateModal.domainTrack && (
                                <>
                                  <span className="text-gray-300 dark:text-neutral-700">•</span>
                                  <span className="text-[10px] font-mono text-gray-400">
                                    {activeTeammateModal.domainTrack}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Header Action Buttons */}
                        <div className="flex items-center gap-2">
                          {activeTeammateModal.githubUsername && (
                            <a
                              href={`https://github.com/${activeTeammateModal.githubUsername}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2 rounded-xl bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition cursor-pointer"
                              title={`GitHub: @${activeTeammateModal.githubUsername}`}
                            >
                              <GithubIcon className="w-3.5 h-3.5" />
                            </a>
                          )}

                          <button
                            onClick={() => {
                              setChatMessages([]);
                              toast.info('Chat view cleared');
                            }}
                            className="p-2 rounded-xl bg-gray-100 dark:bg-neutral-800 text-gray-500 hover:text-rose-500 transition cursor-pointer"
                            title="Clear conversation"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                    {/* Messages Area */}
                    <div
                      ref={chatContainerRef}
                      className="flex-1 overflow-y-auto px-6 py-4 space-y-3 min-h-[380px] max-h-[480px]"
                    >
                      {/* Date separator */}
                      <div className="flex items-center gap-3 py-1">
                        <div className="flex-1 h-px bg-gray-200 dark:bg-neutral-800" />
                        <span className="text-[9px] font-mono font-bold text-gray-400 uppercase tracking-wider px-2">
                          Conversation Stream
                        </span>
                        <div className="flex-1 h-px bg-gray-200 dark:bg-neutral-800" />
                      </div>

                      {/* Chat started notice */}
                      <div className="text-center">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-gray-400 bg-gray-100 dark:bg-neutral-800 px-3 py-1 rounded-full">
                          <Hash className="w-3 h-3" />
                          Direct channel with {activeTeammateModal.name}
                        </span>
                      </div>

                      {chatMessages.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-12 text-center space-y-2">
                          <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                            className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-neutral-800 flex items-center justify-center mb-1 text-gray-400"
                          >
                            <MessageSquare className="w-6 h-6" />
                          </motion.div>
                          <p className="text-xs font-bold text-gray-700 dark:text-gray-300">
                            No messages yet
                          </p>
                          <p className="text-[11px] text-gray-400">
                            Say hello to {activeTeammateModal.name} to start collaborating! 👋
                          </p>
                        </div>
                      )}

                      {chatMessages.map((msg, mIdx) => {
                        const isMine = msg.senderId === user?._id || msg.senderId === 'guest_user';
                        const isCode =
                          msg.text?.startsWith('```') ||
                          msg.text?.includes('\n  ') ||
                          msg.text?.startsWith('const ') ||
                          msg.text?.startsWith('import ');
                        const timeStr = msg.timestamp
                          ? new Date(msg.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })
                          : 'now';

                        return (
                          <motion.div
                            key={mIdx}
                            initial={{ opacity: 0, y: 10, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                            className={`flex items-end gap-2 ${
                              isMine ? 'flex-row-reverse' : 'flex-row'
                            }`}
                          >
                            {/* Avatar (other person only) */}
                            {!isMine && (
                              <div className="w-7 h-7 rounded-xl bg-gray-200 dark:bg-neutral-700 font-bold text-[10px] flex items-center justify-center shrink-0 text-gray-700 dark:text-gray-300">
                                {activeTeammateModal.name?.slice(0, 2).toUpperCase()}
                              </div>
                            )}

                            <div
                              className={`max-w-[72%] space-y-1 ${
                                isMine ? 'items-end' : 'items-start'
                              } flex flex-col`}
                            >
                              {/* Attachment */}
                              {msg.attachmentUrl && (
                                <div
                                  className={`rounded-2xl overflow-hidden ${
                                    isMine ? 'rounded-br-sm' : 'rounded-bl-sm'
                                  }`}
                                >
                                  {msg.attachmentUrl.startsWith('data:image') ? (
                                    <img
                                      src={msg.attachmentUrl}
                                      alt={msg.attachmentName || 'attachment'}
                                      className="rounded-2xl max-h-52 object-cover w-full"
                                    />
                                  ) : (
                                    <a
                                      href={msg.attachmentUrl}
                                      download={msg.attachmentName || 'attachment'}
                                      className={`flex items-center gap-2 px-3 py-2.5 text-[11px] font-mono rounded-2xl ${
                                        isMine
                                          ? 'bg-black text-white dark:bg-white dark:text-black'
                                          : 'bg-gray-100 dark:bg-neutral-800 text-gray-800 dark:text-gray-200'
                                      }`}
                                    >
                                      <FileText className="w-4 h-4 shrink-0" />
                                      <span className="truncate max-w-[150px]">
                                        {msg.attachmentName || 'Download File'}
                                      </span>
                                      <Download className="w-3.5 h-3.5 shrink-0 ml-auto" />
                                    </a>
                                  )}
                                </div>
                              )}

                              {/* Text bubble */}
                              {msg.text &&
                                (isCode ? (
                                  <div
                                    className={`rounded-2xl ${
                                      isMine ? 'rounded-br-sm' : 'rounded-bl-sm'
                                    } overflow-hidden w-full`}
                                  >
                                    <div className="flex items-center gap-2 px-3 py-2 bg-neutral-900 dark:bg-black border-b border-neutral-800">
                                      <Terminal className="w-3 h-3 text-emerald-400" />
                                      <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                                        Code Snippet
                                      </span>
                                    </div>
                                    <pre className="bg-neutral-950 dark:bg-black text-emerald-300 text-[11px] font-mono px-3 py-2.5 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                                      {msg.text.replace(/^```[\w]*\n?/, '').replace(/```$/, '')}
                                    </pre>
                                  </div>
                                ) : (
                                  <div
                                    className={`px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                                      isMine
                                        ? 'bg-black text-white dark:bg-white dark:text-black rounded-br-sm'
                                        : 'bg-gray-100 dark:bg-neutral-800 text-gray-900 dark:text-white rounded-bl-sm'
                                    }`}
                                  >
                                    {msg.text}
                                  </div>
                                ))}

                              {/* Timestamp + read receipt */}
                              <div
                                className={`flex items-center gap-1 px-1 ${
                                  isMine ? 'flex-row-reverse' : 'flex-row'
                                }`}
                              >
                                <span className="text-[9px] font-mono text-gray-400">{timeStr}</span>
                                {isMine && <CheckCheck className="w-3 h-3 text-emerald-400" />}
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}

                      {/* Typing Indicator */}
                      <AnimatePresence>
                        {isPeerTyping && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            className="flex items-end gap-2"
                          >
                            <div className="w-7 h-7 rounded-xl bg-gray-200 dark:bg-neutral-700 font-bold text-[10px] flex items-center justify-center shrink-0">
                              {activeTeammateModal.name?.slice(0, 2).toUpperCase()}
                            </div>
                            <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-gray-100 dark:bg-neutral-800 flex items-center gap-1.5">
                              <span className="text-[10px] font-mono text-gray-400 mr-1">typing</span>
                              {[0, 0.2, 0.4].map((delay, i) => (
                                <motion.span
                                  key={i}
                                  className="w-1.5 h-1.5 rounded-full bg-gray-400"
                                  animate={{ y: [0, -4, 0] }}
                                  transition={{
                                    repeat: Infinity,
                                    duration: 0.8,
                                    delay,
                                    ease: 'easeInOut',
                                  }}
                                />
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Attachment preview banner */}
                    {chatAttachment && (
                      <div className="mx-6 mb-2 px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 truncate">
                          <Paperclip className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                          <span className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300 truncate">
                            {chatAttachment.name}
                          </span>
                          <span className="text-[10px] text-indigo-400 shrink-0">
                            ({(chatAttachment.size / 1024).toFixed(1)} KB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setChatAttachment(null)}
                          className="p-1 hover:text-rose-500 shrink-0 transition cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {/* Input Bar */}
                    <form
                      onSubmit={handleSendChatMessage}
                      className="px-6 py-4 border-t border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900"
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        className="hidden"
                      />

                      <div className="flex items-center gap-2 bg-gray-100 dark:bg-neutral-800 rounded-2xl px-3.5 py-2.5">
                        {/* Attach button */}
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-white dark:hover:bg-neutral-700 transition cursor-pointer shrink-0"
                          title="Attach file (under 5MB)"
                        >
                          <Paperclip className="w-4 h-4" />
                        </button>

                        {/* Code snippet button */}
                        <button
                          type="button"
                          onClick={() =>
                            setChatText((t) => (t.startsWith('```') ? t : '```\n' + t + '\n```'))
                          }
                          className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-white dark:hover:bg-neutral-700 transition cursor-pointer shrink-0"
                          title="Insert Code Snippet"
                        >
                          <Code2 className="w-4 h-4" />
                        </button>

                        {/* Text input */}
                        <input
                          type="text"
                          placeholder={`Message @${activeTeammateModal.name || 'teammate'}...`}
                          value={chatText}
                          onChange={(e) => setChatText(e.target.value)}
                          className="flex-1 bg-transparent text-xs font-medium focus:outline-none text-gray-900 dark:text-white placeholder:text-gray-400 min-w-0"
                        />

                        {/* Send button */}
                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.94 }}
                          disabled={!chatText.trim() && !chatAttachment}
                          className="w-8 h-8 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shadow-sm disabled:opacity-40 cursor-pointer transition shrink-0"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>

                      {/* Input bar hint */}
                      <p className="text-[9px] font-mono text-gray-400 mt-1.5 px-2 text-center">
                        Press Enter to send • Code snippet formatted automatically • Direct channel
                      </p>
                    </form>
                  </>
                )
              ) : (
                /* Empty state when no peer is selected */
                  <div className="flex flex-col items-center justify-center h-full min-h-[580px] text-center px-8 py-20 space-y-4">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                      className="w-16 h-16 rounded-3xl bg-gray-100 dark:bg-neutral-800 flex items-center justify-center shadow-sm text-gray-400"
                    >
                      <MessageSquare className="w-8 h-8" />
                    </motion.div>
                    <div className="space-y-1.5 max-w-sm">
                      <h4 className="font-extrabold text-base text-gray-900 dark:text-white">
                        Direct Messages for Matched Teammates
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                        Direct messaging is allowed exclusively for confirmed teammates. Select a matched teammate from the left to resume collaborating, or match with new developers.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('matchmaker')}
                      className="px-4 py-2.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black text-xs font-extrabold hover:opacity-90 transition cursor-pointer flex items-center gap-2 shadow-xs"
                    >
                      <Users className="w-4 h-4" />
                      <span>Browse Teammate Matchmaker</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── TAB 4: AURA LEADERBOARD STREAM (Dynamic DB Users) ── */}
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
                {(teammates.length
                  ? [...teammates].sort((a, b) => (b.reputation || 100) - (a.reputation || 100)).slice(0, 10)
                  : [
                      { _id: '1', name: 'Marcus Vance', reputation: 500, domainTrack: 'Cybersecurity', location: 'London' },
                      { _id: '2', name: 'Sophia Chen', reputation: 490, domainTrack: 'AI & ML', location: 'Seattle' },
                    ]
                ).map((leader, lIdx) => (
                  <div
                    key={leader._id || lIdx}
                    className="bg-gray-50 dark:bg-neutral-800 p-4 rounded-2xl border border-gray-200 dark:border-neutral-700 flex items-center justify-between text-xs font-semibold"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-black text-xs text-gray-400">#{lIdx + 1}</span>
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{leader.name}</h4>
                        <span className="text-[10px] text-gray-500 font-mono">{leader.location || 'Community'} • {leader.domainTrack || 'Fullstack'}</span>
                      </div>
                    </div>

                    <span className="font-mono font-extrabold text-amber-500">{leader.reputation || 100} Aura</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* ── RIGHT COLUMN: MATCH REQUESTS & SPOTLIGHT (3 Cols, hidden in DM Chat Mode) ── */}
        {activeTab !== 'chat' && (
          <div className="lg:col-span-3 space-y-6">

          {/* Squad Match Requests (Live MongoDB Database Pending Requests) */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between text-xs font-mono font-extrabold text-gray-400 uppercase tracking-widest">
              <span>MATCH REQUESTS</span>
              <UserPlus className="w-3.5 h-3.5 text-indigo-500" />
            </div>

            <div className="space-y-3">
              {teammates.filter((u) => u.relationship === 'pending_received').length > 0 ? (
                teammates
                  .filter((u) => u.relationship === 'pending_received')
                  .map((reqUser) => (
                    <div
                      key={reqUser._id}
                      className="bg-gray-50 dark:bg-neutral-800 p-3.5 rounded-2xl space-y-2 border border-gray-200 dark:border-neutral-700"
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-gray-900 dark:text-white">{reqUser.name}</span>
                        <span className="text-[10px] text-indigo-500 font-mono font-semibold">{reqUser.domainTrack}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
                        "{reqUser.bio || 'Wants to connect and build projects together.'}"
                      </p>
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => handleAcceptMatch(reqUser._id, reqUser.name)}
                          className="flex-1 bg-black text-white dark:bg-white dark:text-black py-1.5 rounded-xl text-[10px] font-extrabold shadow-xs hover:opacity-90 cursor-pointer"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleDeclineMatch(reqUser._id)}
                          className="px-3 bg-gray-200 dark:bg-neutral-700 text-gray-700 dark:text-gray-300 py-1.5 rounded-xl text-[10px] font-bold cursor-pointer"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))
              ) : (
                <p className="text-xs text-gray-400 italic text-center py-3">
                  No pending match requests right now.
                </p>
              )}
            </div>
          </div>

          {/* Engineering Talent Spotlight (Dynamic DB Users) */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between text-xs font-mono font-extrabold text-gray-400 uppercase tracking-widest">
              <span>SPOTLIGHT</span>
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
            </div>

            <div className="space-y-3">
              {(teammates.length
                ? teammates.filter((t) => t._id !== user?._id).slice(0, 2)
                : []
              ).map((talent, tIdx) => (
                <div key={talent._id || tIdx} className="flex items-center justify-between text-xs p-3 rounded-2xl bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700">
                  <div>
                    <h5 className="font-extrabold text-gray-900 dark:text-white">{talent.name}</h5>
                    <span className="text-[10px] font-mono text-gray-500 block">{talent.domainTrack || 'Web Dev'}</span>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTeammateModal(talent);
                      setActiveTab('chat');
                    }}
                    className="p-1.5 rounded-lg bg-black text-white dark:bg-white dark:text-black shadow-xs cursor-pointer"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  </div>
);
};

export default Community;
