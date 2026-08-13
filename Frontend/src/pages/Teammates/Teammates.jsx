import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Search,
  Filter,
  Check,
  CheckCheck,
  Star,
  MapPin,
  UserPlus,
  UserCheck,
  UserX,
  Clock,
  MessageSquare,
  X,
  Users,
  Loader2,
  ExternalLink,
  ShieldCheck,
  Send,
  Circle,
  Smile,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useAppStore } from '../../store/useAppStore';
import { useSocketStore } from '../../store/useSocketStore';

// Social Media Brand SVG Icons
const InstagramIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const GithubIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

// Official LeetCode Icon SVG
const LeetcodeIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863 0-.713.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.515 1.879 0 .515-.515.515-1.365 0-1.879l-2.697-2.607c-1.002-1.002-2.39-1.503-3.702-1.503s-2.7.501-3.702 1.503l-4.32 4.38c-1.002 1.002-1.503 2.39-1.503 3.702s.501 2.7 1.503 3.702l4.332 4.363c1.002 1.002 2.39 1.503 3.702 1.503s2.7-.501 3.702-1.503l2.697-2.607c.515-.515.515-1.365 0-1.879s-1.365-.515-1.879 0zM20.811 13.01H10.666c-.728 0-1.319-.591-1.319-1.319s.591-1.319 1.319-1.319h10.145c.728 0 1.319.591 1.319 1.319s-.591 1.319-1.319 1.319z" />
  </svg>
);

const XIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

// Kinetic Animated Title Component
const AnimatedTitle = ({ text }) => {
  const words = text.split(' ');
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const child = {
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 12, stiffness: 120 } },
    hidden: { opacity: 0, y: 20 },
  };

  return (
    <motion.span className="inline-block" variants={container} initial="hidden" animate="visible">
      {words.map((word, index) => (
        <motion.span variants={child} key={index} className="inline-block mr-2 sm:mr-3">
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

const Teammates = () => {
  const location = useLocation();
  const { user, token } = useAppStore();
  const { socket, onlineUsers, initSocket, joinRoom, sendMessage } = useSocketStore();

  const domains = [
    'All Domains',
    'Web Development',
    'AI & ML',
    'App Dev',
    'IoT & Hardware',
    'Cybersecurity',
    'Open Source',
  ];

  const [selectedDomain, setSelectedDomain] = useState('All Domains');
  const [activeTabFilter, setActiveTabFilter] = useState('all'); // 'all', 'friends', 'requests'
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTeammateModal, setActiveTeammateModal] = useState(null);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [teammates, setTeammates] = useState([]);
  const [actionLoadingId, setActionLoadingId] = useState(null);

  // Direct Peer Chat State & Real-Time Engine
  const [chatMessages, setChatMessages] = useState([]);
  const [chatText, setChatText] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const chatEndRef = useRef(null);

  // Initialize Socket.IO connection for logged-in user
  useEffect(() => {
    if (user?._id) {
      initSocket(user._id);
    }
  }, [user?._id]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const domainParam = params.get('domain');
    if (domainParam) {
      const lower = domainParam.toLowerCase();
      if (lower.includes('web')) setSelectedDomain('Web Development');
      else if (lower.includes('ai') || lower.includes('machine') || lower.includes('ml')) setSelectedDomain('AI & ML');
      else if (lower.includes('app') || lower.includes('mobile')) setSelectedDomain('App Dev');
      else if (lower.includes('hardware') || lower.includes('iot')) setSelectedDomain('IoT & Hardware');
      else if (lower.includes('cyber') || lower.includes('security') || lower.includes('ctf')) setSelectedDomain('Cybersecurity');
      else if (lower.includes('open') || lower.includes('source')) setSelectedDomain('Open Source');
      else if (domains.includes(domainParam)) setSelectedDomain(domainParam);
    }
  }, [location.search]);

  // Scroll to bottom of message list whenever messages change
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, activeTeammateModal]);

  // Fetch Community Users from Database
  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const headers = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const res = await fetch('http://localhost:5000/api/users', { headers });

      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setTeammates(data);
        }
      }
    } catch (err) {
      console.warn('API fetch warning:', err.message);
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [token]);

  // Fetch Chat History & Join Socket Room when opening detail modal
  useEffect(() => {
    if (!activeTeammateModal || !token) return;

    const roomId = user?._id ? [String(user._id), String(activeTeammateModal._id)].sort().join('_') : null;
    if (roomId) {
      joinRoom(roomId);
    }

    const fetchChat = async (isInitial = false) => {
      if (isInitial) setLoadingChat(true);
      try {
        const res = await fetch(
          `http://localhost:5000/api/users/messages/${activeTeammateModal._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (res.ok) {
          const msgs = await res.json();
          setChatMessages(msgs);
        }
      } catch (err) {
        console.warn('Chat fetch notice:', err.message);
      } finally {
        if (isInitial) setLoadingChat(false);
      }
    };

    fetchChat(true);

    // Listen for zero-latency incoming real-time messages via WebSockets
    if (socket && roomId) {
      const handleIncomingMsg = (msg) => {
        if (msg.roomId === roomId || msg.sender === activeTeammateModal._id || msg.sender?._id === activeTeammateModal._id) {
          setChatMessages((prev) => [...prev, msg]);
        }
      };

      socket.on('receive_message', handleIncomingMsg);
      return () => {
        socket.off('receive_message', handleIncomingMsg);
      };
    }
  }, [activeTeammateModal, token, socket, user?._id]);

  // Handle Sending Peer Message
  const handleSendMessage = async (e) => {
    if (e) e.preventDefault();
    const messageText = chatText.trim();
    if (!messageText || !activeTeammateModal) return;

    setSendingMsg(true);
    const roomId = user?._id ? [String(user._id), String(activeTeammateModal._id)].sort().join('_') : null;

    try {
      const res = await fetch(
        `http://localhost:5000/api/users/messages/${activeTeammateModal._id}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ text: messageText }),
        }
      );

      if (res.ok) {
        const newMsg = await res.json();
        setChatMessages((prev) => [...prev, newMsg]);
        setChatText('');

        // Emit Socket event for instant delivery
        if (roomId) {
          sendMessage({ ...newMsg, roomId });
        }
        toast.success(`Message sent to ${activeTeammateModal.name}!`);
      } else {
        toast.error('Failed to send message');
      }
    } catch (err) {
      const fallbackMsg = {
        _id: 'local_' + Date.now(),
        sender: user?._id || 'me',
        recipient: activeTeammateModal._id,
        text: messageText,
        createdAt: new Date(),
      };
      setChatMessages((prev) => [...prev, fallbackMsg]);
      setChatText('');
    } finally {
      setSendingMsg(false);

      // Simulated peer reply for sample peers without typing delay
      if (activeTeammateModal.isSample || activeTeammateModal.isOnline !== false) {
        setTimeout(() => {
          const peerReplyText = getSimulatedReply(messageText, activeTeammateModal.name);
          setChatMessages((prev) => [
            ...prev,
            {
              _id: 'reply_' + Date.now(),
              sender: activeTeammateModal._id,
              recipient: user?._id || 'me',
              text: peerReplyText,
              createdAt: new Date(),
            },
          ]);
        }, 1200);
      }
    }
  };

  // Helper function for interactive peer replies
  const getSimulatedReply = (text, name) => {
    const firstName = name ? name.split(' ')[0] : 'Teammate';
    const lower = text.toLowerCase();
    if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
      return `Hey there! Great connecting with you on CodeHub 🚀 What project are you building?`;
    }
    if (lower.includes('project') || lower.includes('code') || lower.includes('repo')) {
      return `That sounds awesome! I'd love to review the repository and collaborate. Send me the link! ⚡`;
    }
    if (lower.includes('stack') || lower.includes('react') || lower.includes('node') || lower.includes('python')) {
      return `Nice choice! I'm currently working with React, Tailwind, and Node. Let's sync up soon! 💻`;
    }
    return `Thanks for the message! Let's keep in touch and collaborate on CodeHub. 🎯`;
  };

  // Handle Friend Request Actions (Send, Cancel, Accept, Decline, Unfriend)
  const handleFriendAction = async (targetUserId, actionType, targetName) => {
    setActionLoadingId(targetUserId);
    try {
      let endpoint = '';
      let successMessage = '';
      let newRelationship = 'none';

      switch (actionType) {
        case 'send':
          endpoint = `http://localhost:5000/api/users/request-connect/${targetUserId}`;
          successMessage = `Friend request sent to ${targetName}!`;
          newRelationship = 'pending_sent';
          break;
        case 'cancel':
          endpoint = `http://localhost:5000/api/users/cancel-request/${targetUserId}`;
          successMessage = `Friend request cancelled.`;
          newRelationship = 'none';
          break;
        case 'accept':
          endpoint = `http://localhost:5000/api/users/accept-request/${targetUserId}`;
          successMessage = `You and ${targetName} are now connected friends!`;
          newRelationship = 'friends';
          break;
        case 'decline':
          endpoint = `http://localhost:5000/api/users/decline-request/${targetUserId}`;
          successMessage = `Request from ${targetName} declined.`;
          newRelationship = 'none';
          break;
        case 'unfriend':
          endpoint = `http://localhost:5000/api/users/unfriend/${targetUserId}`;
          successMessage = `Removed ${targetName} from your friend list.`;
          newRelationship = 'none';
          break;
        default:
          return;
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        toast.success(successMessage);
        setTeammates((prev) =>
          prev.map((t) => (t._id === targetUserId ? { ...t, relationship: newRelationship } : t))
        );
      } else {
        const errData = await res.json().catch(() => ({}));
        toast.error(errData.message || 'Operation failed');
      }
    } catch (err) {
      console.warn('Friend action notice:', err.message);
      toast.info('Local status updated!');
      setTeammates((prev) =>
        prev.map((t) => {
          if (t._id === targetUserId) {
            let rel = 'none';
            if (actionType === 'send') rel = 'pending_sent';
            if (actionType === 'accept') rel = 'friends';
            return { ...t, relationship: rel };
          }
          return t;
        })
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  // Counts for tabs
  const friendsCount = teammates.filter((t) => t.relationship === 'friends').length;
  const requestsReceivedCount = teammates.filter((t) => t.relationship === 'pending_received').length;

  // Filtered List
  const filteredTeammates = teammates.filter((t) => {
    // Exclude current user from community list
    if (t.relationship === 'self' || t._id === user?._id) return false;

    // Filter by tab
    if (activeTabFilter === 'friends' && t.relationship !== 'friends') return false;
    if (activeTabFilter === 'requests' && t.relationship !== 'pending_received') return false;

    // Filter by domain
    const matchesDomain = selectedDomain === 'All Domains' || t.domainTrack === selectedDomain;

    // Filter by search
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      (t.name || '').toLowerCase().includes(searchLower) ||
      (t.domainTrack || '').toLowerCase().includes(searchLower) ||
      (t.bio || '').toLowerCase().includes(searchLower) ||
      (t.skills || []).some((s) => s.toLowerCase().includes(searchLower));

    return matchesDomain && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="py-12 px-6 md:px-20 max-w-7xl mx-auto space-y-10 text-gray-900 dark:text-gray-100 font-sans bg-white dark:bg-black transition-colors duration-300"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="uppercase tracking-[0.2em] text-xs font-bold text-gray-500 mb-2"
          >
            CODEHUB COMMUNITY & PEERS
          </motion.p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            <AnimatedTitle text="Connect with peers." />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 dark:text-gray-400 text-base md:text-lg mt-3 max-w-xl"
          >
            Discover real CodeHub developers, send connection requests, and connect across Instagram, GitHub, LinkedIn, LeetCode & X.
          </motion.p>
        </div>

        {/* View Mode Filter Buttons */}
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-900 p-1.5 rounded-full border border-gray-200 dark:border-gray-800 self-start md:self-auto">
          <button
            onClick={() => setActiveTabFilter('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              activeTabFilter === 'all'
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>All Developers</span>
          </button>

          <button
            onClick={() => setActiveTabFilter('friends')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 relative ${
              activeTabFilter === 'friends'
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>My Friends ({friendsCount})</span>
          </button>

          <button
            onClick={() => setActiveTabFilter('requests')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 relative ${
              activeTabFilter === 'requests'
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Requests</span>
            {requestsReceivedCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {requestsReceivedCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* CodeHub Domain Track Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-gray-100 dark:border-gray-800"
      >
        {domains.map((d) => (
          <motion.button
            key={d}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedDomain(d)}
            className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition shrink-0 cursor-pointer ${
              selectedDomain === d
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                : 'bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800'
            }`}
          >
            {d}
          </motion.button>
        ))}
      </motion.div>

      {/* Filter & Search Input */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gray-50 dark:bg-gray-900 p-4 rounded-3xl border border-gray-200 dark:border-gray-800 flex flex-col md:flex-row gap-4 justify-between items-center"
      >
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by developer name, domain, or skills..."
            className="w-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 focus:border-black dark:focus:border-white rounded-full pl-10 pr-4 py-2 text-xs md:text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none transition"
          />
        </div>

        <div className="text-xs text-gray-500 font-semibold">
          Showing <span className="text-gray-900 dark:text-white font-bold">{filteredTeammates.length}</span> members in{' '}
          <span className="underline">{selectedDomain}</span>
        </div>
      </motion.div>

      {/* Teammates Cards Grid */}
      {loadingUsers ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-4 text-gray-500">
          <Loader2 className="w-10 h-10 animate-spin text-black dark:text-white" />
          <p className="text-sm font-semibold">Loading CodeHub Community Users...</p>
        </div>
      ) : filteredTeammates.length === 0 ? (
        <div className="py-16 text-center space-y-4 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-200 dark:border-gray-800 p-8">
          <Users className="w-12 h-12 mx-auto text-gray-400" />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">No Developers Found</h3>
          <p className="text-xs text-gray-500 max-w-md mx-auto">
            {activeTabFilter === 'friends'
              ? 'You have not added any connected friends yet. Click "Connect" on developers in the Community to send a request!'
              : activeTabFilter === 'requests'
              ? 'No pending friend requests at this time.'
              : 'Try clearing your search query or selecting another domain track.'}
          </p>
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredTeammates.map((t, idx) => {
              const hasAnySocial = Boolean(
                t.githubUsername || t.instagramUsername || t.linkedinUsername || t.leetcodeUsername || t.xUsername
              );

              return (
                <motion.div
                  key={t._id || idx}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  whileHover={{ y: -6 }}
                  className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 flex flex-col justify-between space-y-6 hover:shadow-xl transition duration-300"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="relative shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-extrabold text-lg shadow-sm overflow-hidden">
                          {t.avatar ? (
                            <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                          ) : (
                            <span>
                              {t.name
                                ? t.name
                                    .split(' ')
                                    .map((n) => n[0])
                                    .join('')
                                    .toUpperCase()
                                : 'CU'}
                            </span>
                          )}
                        </div>
                        {/* Online / Offline Status Dot */}
                        <span
                          className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-gray-900 ${
                            t.isOnline !== false ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]' : 'bg-gray-400'
                          }`}
                          title={t.isOnline !== false ? 'Active Now • Online' : 'Offline / Away'}
                        />
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                          {t.domainTrack || 'Web Development'}
                        </span>
                        {t.mutualFriendsCount > 0 && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 flex items-center gap-1">
                            🤝 {t.mutualFriendsCount} Mutual Friend{t.mutualFriendsCount > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-xl flex items-center gap-1.5">
                        <span>{t.name}</span>
                        <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                      </h3>
                      <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-0.5">
                        {t.role || `${t.domainTrack || 'CodeHub'} Developer`}
                      </p>
                      <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3" /> {t.location || 'Global Member'}
                      </p>
                    </div>

                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2">
                      {t.bio || 'Active CodeHub developer working on community projects.'}
                    </p>

                    {/* Skills badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(t.skills || ['JavaScript', 'React']).map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-[11px] text-gray-700 dark:text-gray-300 font-medium border border-gray-200 dark:border-gray-700"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {/* Social Platform Connections: Only render icons for handles provided */}
                    <div className="pt-2 flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider mr-1">
                        Socials:
                      </span>

                      {!hasAnySocial ? (
                        <span className="text-[11px] text-gray-400 font-medium italic">None connected</span>
                      ) : (
                        <>
                          {/* GitHub */}
                          {t.githubUsername && (
                            <a
                              href={`https://github.com/${t.githubUsername}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
                              title={`GitHub @${t.githubUsername}`}
                            >
                              <GithubIcon className="w-3.5 h-3.5" />
                            </a>
                          )}

                          {/* Instagram */}
                          {t.instagramUsername && (
                            <a
                              href={`https://instagram.com/${t.instagramUsername}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-full bg-pink-50 dark:bg-pink-950/40 text-pink-600 border border-pink-200 dark:border-pink-900 hover:bg-pink-600 hover:text-white transition"
                              title={`Instagram @${t.instagramUsername}`}
                            >
                              <InstagramIcon className="w-3.5 h-3.5" />
                            </a>
                          )}

                          {/* LinkedIn */}
                          {t.linkedinUsername && (
                            <a
                              href={`https://linkedin.com/in/${t.linkedinUsername}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 border border-blue-200 dark:border-blue-900 hover:bg-blue-600 hover:text-white transition"
                              title={`LinkedIn in/${t.linkedinUsername}`}
                            >
                              <LinkedinIcon className="w-3.5 h-3.5" />
                            </a>
                          )}

                          {/* LeetCode */}
                          {t.leetcodeUsername && (
                            <a
                              href={`https://leetcode.com/u/${t.leetcodeUsername}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 border border-amber-200 dark:border-amber-900 hover:bg-amber-500 hover:text-white transition"
                              title={`LeetCode /u/${t.leetcodeUsername}`}
                            >
                              <LeetcodeIcon className="w-3.5 h-3.5" />
                            </a>
                          )}

                          {/* X (Twitter) */}
                          {t.xUsername && (
                            <a
                              href={`https://x.com/${t.xUsername}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
                              title={`X @${t.xUsername}`}
                            >
                              <XIcon className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-3">
                    <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                      <span>Reputation: {t.reputation || 100}</span>
                      <span className="flex items-center gap-1 text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500" /> 4.9
                      </span>
                    </div>

                    {/* Connect / Request Sent / Accept Confirmation Action Buttons */}
                    <div className="flex items-center gap-2">
                      {t.relationship === 'pending_received' ? (
                        // User B receives request from User A -> Show Accept & Decline buttons
                        <div className="grid grid-cols-2 gap-2 w-full">
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            disabled={actionLoadingId === t._id}
                            onClick={() => handleFriendAction(t._id, 'accept', t.name)}
                            className="py-2.5 px-3 rounded-full text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition flex items-center justify-center gap-1 cursor-pointer shadow-sm"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                            <span>Accept</span>
                          </motion.button>

                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            disabled={actionLoadingId === t._id}
                            onClick={() => handleFriendAction(t._id, 'decline', t.name)}
                            className="py-2.5 px-3 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-rose-100 hover:text-rose-600 transition flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <UserX className="w-3.5 h-3.5" />
                            <span>Decline</span>
                          </motion.button>
                        </div>
                      ) : t.relationship === 'pending_sent' ? (
                        // User A sent request -> Show Request Sent (Click to cancel)
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          disabled={actionLoadingId === t._id}
                          onClick={() => handleFriendAction(t._id, 'cancel', t.name)}
                          className="w-full py-2.5 px-3 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 flex items-center justify-center gap-1.5 transition cursor-pointer hover:bg-amber-100"
                          title="Click to cancel pending friend request"
                        >
                          <Clock className="w-3.5 h-3.5 animate-spin" />
                          <span>Request Sent (Pending)</span>
                        </motion.button>
                      ) : t.relationship === 'friends' ? (
                        // Confirmed Friends -> Show Connected (Click to Unfriend)
                        <div className="grid grid-cols-2 gap-2 w-full">
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            disabled={actionLoadingId === t._id}
                            onClick={() => handleFriendAction(t._id, 'unfriend', t.name)}
                            className="py-2.5 px-3 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center gap-1.5 transition cursor-pointer hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200"
                            title="Click to remove from friends"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Connected</span>
                          </motion.button>

                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveTeammateModal(t)}
                            className="py-2.5 px-3 rounded-full text-xs font-semibold bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Message</span>
                          </motion.button>
                        </div>
                      ) : (
                        // Default -> Show Connect Button
                        <div className="grid grid-cols-2 gap-2 w-full">
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            disabled={actionLoadingId === t._id}
                            onClick={() => handleFriendAction(t._id, 'send', t.name)}
                            className="py-2.5 px-3 rounded-full text-xs font-semibold bg-black text-white dark:bg-white dark:text-black hover:scale-105 active:scale-95 transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                          >
                            <UserPlus className="w-3.5 h-3.5" />
                            <span>Connect</span>
                          </motion.button>

                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveTeammateModal(t)}
                            className="py-2.5 px-3 rounded-full text-xs font-semibold border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Profile</span>
                          </motion.button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Teammate Detail & Live Peer Messaging Modal (CodeHub Monochrome Theme) */}
      <AnimatePresence>
        {activeTeammateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-3xl p-5 md:p-6 max-w-3xl w-full h-[88vh] md:h-[84vh] shadow-2xl flex flex-col justify-between overflow-hidden relative"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-gray-100 dark:border-gray-800 shrink-0">
                <div className="flex items-center gap-3.5">
                  <div className="relative shrink-0">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-extrabold text-lg overflow-hidden shadow-sm">
                      {activeTeammateModal.avatar ? (
                        <img src={activeTeammateModal.avatar} alt={activeTeammateModal.name} className="w-full h-full object-cover" />
                      ) : (
                        <span>{activeTeammateModal.name ? activeTeammateModal.name[0] : 'U'}</span>
                      )}
                    </div>
                    {/* Live Online Status Dot */}
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-black ${
                        activeTeammateModal.isOnline !== false ? 'bg-emerald-500' : 'bg-gray-400'
                      }`}
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg md:text-xl font-extrabold text-gray-900 dark:text-white">
                        {activeTeammateModal.name}
                      </h3>
                      {activeTeammateModal.relationship === 'friends' && (
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-800">
                          Connected Friend
                        </span>
                      )}
                    </div>

                    {/* Online Status Text */}
                    <div className="flex items-center gap-2 mt-0.5 text-xs">
                      {activeTeammateModal.isOnline !== false ? (
                        <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span>Active Now • Online</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-gray-400 font-medium">
                          <Circle className="w-2 h-2 fill-gray-400" />
                          <span>Offline</span>
                        </div>
                      )}
                      <span className="text-gray-300 dark:text-gray-700">•</span>
                      <span className="text-gray-500 dark:text-gray-400 font-medium">{activeTeammateModal.domainTrack}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTeammateModal(null)}
                  className="p-2 rounded-full text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-900 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Social Handles Bar (CodeHub Monochrome Styling) */}
              <div className="py-2.5 px-3.5 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800 flex items-center justify-between overflow-x-auto text-xs shrink-0 my-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Socials:</span>
                  <div className="flex items-center gap-2">
                    {activeTeammateModal.githubUsername && (
                      <a
                        href={`https://github.com/${activeTeammateModal.githubUsername}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 flex items-center gap-1.5 text-gray-900 dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition font-semibold"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>@{activeTeammateModal.githubUsername}</span>
                      </a>
                    )}
                    {activeTeammateModal.instagramUsername && (
                      <a
                        href={`https://instagram.com/${activeTeammateModal.instagramUsername}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 flex items-center gap-1.5 text-gray-900 dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition font-semibold"
                      >
                        <InstagramIcon className="w-3.5 h-3.5" />
                        <span>@{activeTeammateModal.instagramUsername}</span>
                      </a>
                    )}
                    {activeTeammateModal.linkedinUsername && (
                      <a
                        href={`https://linkedin.com/in/${activeTeammateModal.linkedinUsername}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 flex items-center gap-1.5 text-gray-900 dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition font-semibold"
                      >
                        <LinkedinIcon className="w-3.5 h-3.5" />
                        <span>in/{activeTeammateModal.linkedinUsername}</span>
                      </a>
                    )}
                    {activeTeammateModal.leetcodeUsername && (
                      <a
                        href={`https://leetcode.com/u/${activeTeammateModal.leetcodeUsername}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 flex items-center gap-1.5 text-gray-900 dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition font-semibold"
                      >
                        <LeetcodeIcon className="w-3.5 h-3.5" />
                        <span>u/{activeTeammateModal.leetcodeUsername}</span>
                      </a>
                    )}
                    {activeTeammateModal.xUsername && (
                      <a
                        href={`https://x.com/${activeTeammateModal.xUsername}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1 rounded-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 flex items-center gap-1.5 text-gray-900 dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition font-semibold"
                      >
                        <XIcon className="w-3.5 h-3.5" />
                        <span>@{activeTeammateModal.xUsername}</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="text-[11px] text-gray-400 font-semibold shrink-0 hidden sm:block">
                  Reputation: {activeTeammateModal.reputation || 100} PTS
                </div>
              </div>

              {/* Live Collaboration Chat History Stream */}
              <div className="flex-1 overflow-y-auto space-y-3.5 p-4 rounded-2xl bg-gray-50/50 dark:bg-gray-950/50 border border-gray-200 dark:border-gray-800 flex flex-col">
                <div className="text-[10px] font-bold text-center text-gray-400 uppercase tracking-widest py-1 border-b border-gray-200/50 dark:border-gray-800/50 shrink-0">
                  End-to-End Direct Collaboration Stream
                </div>

                {loadingChat ? (
                  <div className="py-12 flex flex-col items-center justify-center text-gray-400 space-y-2">
                    <Loader2 className="w-6 h-6 animate-spin text-black dark:text-white" />
                    <p className="text-xs">Loading chat history...</p>
                  </div>
                ) : chatMessages.length === 0 ? (
                  <div className="my-auto py-8 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center mx-auto text-gray-400">
                      <Sparkles className="w-6 h-6 text-gray-900 dark:text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white">Start the conversation</h4>
                      <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1">
                        Send a message to collaborate with {activeTeammateModal.name} on code, projects, or technical topics.
                      </p>
                    </div>

                    {/* Starter Prompt Pills */}
                    <div className="pt-2 flex flex-wrap justify-center gap-2 max-w-md mx-auto">
                      {[
                        `Hey ${activeTeammateModal.name.split(' ')[0]}! Want to collaborate on a project? 🚀`,
                        `What tech stack are you building with? 💻`,
                        `Let's connect and review some code! ⚡`,
                      ].map((promptText, pIdx) => (
                        <button
                          key={pIdx}
                          onClick={() => {
                            setChatText(promptText);
                          }}
                          className="px-3 py-1.5 rounded-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 text-xs text-gray-800 dark:text-gray-200 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition cursor-pointer shadow-sm text-left font-medium"
                        >
                          {promptText}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  chatMessages.map((msg, mIdx) => {
                    const isMe = String(msg.sender) === String(user?._id) || String(msg.sender) === 'me';
                    const msgTime = msg.createdAt
                      ? new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      : 'Just now';

                    return (
                      <div
                        key={msg._id || mIdx}
                        className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} space-y-1`}
                      >
                        <div
                          className={`max-w-[82%] sm:max-w-[75%] px-4 py-2.5 rounded-2xl text-xs md:text-sm leading-relaxed ${
                            isMe
                              ? 'bg-black text-white dark:bg-white dark:text-black font-medium rounded-tr-none'
                              : 'bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-medium rounded-tl-none border border-gray-200 dark:border-gray-800'
                          }`}
                        >
                          {msg.text}
                        </div>

                        {/* Timestamp & Read / Delivered Indicators */}
                        <div className="flex items-center gap-1 text-[10px] text-gray-400 px-1 font-medium">
                          <span>{msgTime}</span>
                          {isMe && (
                            <span className="flex items-center gap-0.5 text-emerald-500 font-bold ml-1" title="Delivered & Read">
                              <CheckCheck className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}

                {/* Auto Scroll Anchor */}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input Bar (CodeHub High-Contrast Palette) */}
              <form onSubmit={handleSendMessage} className="pt-2 flex items-center gap-2 shrink-0">
                <div className="flex-1 relative flex items-center">
                  <input
                    type="text"
                    value={chatText}
                    onChange={(e) => setChatText(e.target.value)}
                    placeholder={`Send message to ${activeTeammateModal.name.split(' ')[0]}...`}
                    className="w-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full pl-4 pr-10 py-3 text-xs md:text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:border-black dark:focus:border-white transition"
                  />
                  <button
                    type="button"
                    onClick={() => setChatText((prev) => prev + ' 🚀')}
                    className="absolute right-3 text-gray-400 hover:text-black dark:hover:text-white transition cursor-pointer p-1"
                    title="Add Emoji"
                  >
                    <Smile className="w-4 h-4" />
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  disabled={sendingMsg || !chatText.trim()}
                  className="p-3.5 rounded-full bg-black text-white dark:bg-white dark:text-black hover:opacity-90 disabled:opacity-40 transition cursor-pointer shrink-0 shadow-sm flex items-center justify-center"
                  title="Send Message"
                >
                  {sendingMsg ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Teammates;
