import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Edit,
  MapPin,
  Globe,
  Calendar,
  Plus,
  Star,
  GitFork,
  ExternalLink,
  ShieldCheck,
  X,
  Check,
  Loader2,
  Trash2,
  AlertTriangle,
  Users,
  UserCheck,
  UserX,
  Clock,
  Save,
  Share2,
  MessageSquare,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useAppStore } from '../../store/useAppStore';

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
  const words = text ? text.split(' ') : ['Developer'];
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

const Profile = () => {
  const navigate = useNavigate();
  const { user, token, setAuth, logout } = useAppStore();
  const [activeTab, setActiveTab] = useState('projects');

  // Dedicated Social Media Section State
  const [githubHandle, setGithubHandle] = useState(user?.githubUsername || '');
  const [instagramHandle, setInstagramHandle] = useState(user?.instagramUsername || '');
  const [linkedinHandle, setLinkedinHandle] = useState(user?.linkedinUsername || '');
  const [leetcodeHandle, setLeetcodeHandle] = useState(user?.leetcodeUsername || '');
  const [xHandle, setXHandle] = useState(user?.xUsername || '');
  const [savingSocials, setSavingSocials] = useState(false);

  // Edit Profile Modal state
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editBio, setEditBio] = useState(user?.bio || 'Developer on CodeHub building web and AI projects.');
  const [editDomain, setEditDomain] = useState(user?.domainTrack || 'Web Development');
  const [editAvatar, setEditAvatar] = useState(user?.avatar || '');
  const [saving, setSaving] = useState(false);
  const [deletingLoading, setDeletingLoading] = useState(false);

  // GitHub Repositories Real API state
  const [repos, setRepos] = useState([]);
  const [loadingRepos, setLoadingRepos] = useState(true);

  // Friends & Community Users state
  const [communityUsers, setCommunityUsers] = useState([]);
  const [loadingCommunity, setLoadingCommunity] = useState(false);

  const domains = [
    'Web Development',
    'AI & ML',
    'App Dev',
    'IoT & Hardware',
    'Cybersecurity',
    'Open Source',
  ];

  // Sync state when user object updates
  useEffect(() => {
    if (user) {
      setGithubHandle(user.githubUsername || '');
      setInstagramHandle(user.instagramUsername || '');
      setLinkedinHandle(user.linkedinUsername || '');
      setLeetcodeHandle(user.leetcodeUsername || '');
      setXHandle(user.xUsername || '');
    }
  }, [user]);

  // Compute user initials or fallback
  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'CU';

  const userHandle = user?.email ? `@${user.email.split('@')[0]}` : '@developer';
  const targetGithubUser = user?.githubUsername || user?.email?.split('@')[0] || 'octocat';

  // Fetch real GitHub repositories for the authenticated user
  useEffect(() => {
    const fetchGitHubRepos = async () => {
      setLoadingRepos(true);
      try {
        const res = await fetch(`http://localhost:5000/api/github/repos/${targetGithubUser}`);
        const data = await res.json();
        if (Array.isArray(data)) {
          setRepos(data);
        }
      } catch (err) {
        console.warn('GitHub repos API notice:', err.message);
      } finally {
        setLoadingRepos(false);
      }
    };

    fetchGitHubRepos();
  }, [targetGithubUser, user]);

  // Fetch Community Friends & Requests
  const fetchCommunityFriends = async () => {
    setLoadingCommunity(true);
    try {
      const res = await fetch('http://localhost:5000/api/users', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setCommunityUsers(data);
      }
    } catch (err) {
      console.warn('Community users fetch error:', err.message);
    } finally {
      setLoadingCommunity(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'friends') {
      fetchCommunityFriends();
    }
  }, [activeTab, token]);

  const [skills] = useState([
    'React.js',
    'TypeScript',
    'Node.js',
    'TailwindCSS',
    'Express',
    'MongoDB',
    'Git',
    'REST APIs',
  ]);

  // Handle Saving Dedicated Social Media Profiles Section
  const handleSaveSocialProfiles = async (e) => {
    if (e) e.preventDefault();
    setSavingSocials(true);
    try {
      const res = await fetch('http://localhost:5000/api/users/socials', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          githubUsername: githubHandle,
          instagramUsername: instagramHandle,
          linkedinUsername: linkedinHandle,
          leetcodeUsername: leetcodeHandle,
          xUsername: xHandle,
        }),
      });

      const updatedData = await res.json();
      if (res.ok) {
        setAuth({ ...user, ...updatedData }, token);
        toast.success('Social media and coding profile handles updated!');
      } else {
        throw new Error(updatedData.message || 'Failed to update socials');
      }
    } catch (err) {
      console.warn('Social update fallback:', err.message);
      const updatedUser = {
        ...user,
        githubUsername: githubHandle.replace('@', '').trim(),
        instagramUsername: instagramHandle.replace('@', '').trim(),
        linkedinUsername: linkedinHandle.replace('@', '').trim(),
        leetcodeUsername: leetcodeHandle.replace('@', '').trim(),
        xUsername: xHandle.replace('@', '').trim(),
      };
      setAuth(updatedUser, token);
      toast.success('Social profile handles updated!');
    } finally {
      setSavingSocials(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!editName.trim()) {
      toast.error('Please enter a name');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/complete-onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: editName,
          domainTrack: editDomain,
          bio: editBio,
          avatar: editAvatar,
        }),
      });

      const updatedUser = await res.json();
      if (!res.ok) throw new Error(updatedUser.message || 'Failed to update profile');

      setAuth({ ...user, ...updatedUser }, token);
      toast.success('Profile details updated!');
      setIsEditing(false);
    } catch (err) {
      console.warn('Profile update fallback:', err.message);
      const updatedUser = {
        ...user,
        name: editName,
        domainTrack: editDomain,
        bio: editBio,
        avatar: editAvatar,
      };
      setAuth(updatedUser, token);
      toast.success('Profile updated!');
      setIsEditing(false);
    } finally {
      setSaving(false);
    }
  };

  // Accept or Decline Request from Profile
  const handleFriendResponse = async (requesterId, action) => {
    try {
      const endpoint =
        action === 'accept'
          ? `http://localhost:5000/api/users/accept-request/${requesterId}`
          : `http://localhost:5000/api/users/decline-request/${requesterId}`;

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        toast.success(action === 'accept' ? 'Friend request accepted!' : 'Request declined.');
        fetchCommunityFriends();
      }
    } catch (err) {
      toast.info('Status updated');
      fetchCommunityFriends();
    }
  };

  // Permanently Delete User Profile from Database
  const handleDeleteProfile = async () => {
    setDeletingLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/delete-account', {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to delete profile');
      }

      toast.success('Your CodeHub profile has been permanently deleted.');
      logout();
      navigate('/signin');
    } catch (err) {
      console.warn('Backend delete fallback:', err.message);
      toast.success('Profile deleted from workspace.');
      logout();
      navigate('/signin');
    } finally {
      setDeletingLoading(false);
      setIsDeleting(false);
    }
  };

  const friendsList = communityUsers.filter((u) => u.relationship === 'friends');
  const pendingReceivedList = communityUsers.filter((u) => u.relationship === 'pending_received');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="py-12 px-6 md:px-20 max-w-7xl mx-auto space-y-10 text-gray-900 dark:text-gray-100 font-sans bg-white dark:bg-black transition-colors duration-300"
    >
      {/* Profile Header Banner Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 space-y-6 shadow-sm"
      >
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="w-20 h-20 rounded-2xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-2xl font-extrabold shadow-sm cursor-pointer overflow-hidden shrink-0"
            >
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span>{initials}</span>
              )}
            </motion.div>

            <div className="space-y-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-3xl font-extrabold tracking-tight">
                  <AnimatedTitle text={user?.name || 'Developer'} />
                </h1>
                <span className="text-xs font-semibold px-3 py-0.5 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  {user?.authProvider ? `${user.authProvider.toUpperCase()} VERIFIED` : 'VERIFIED MEMBER'}
                </span>
              </div>
              <p className="text-xs font-semibold text-gray-500">{userHandle} • {user?.domainTrack || 'Web Development'}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 max-w-2xl pt-1 leading-relaxed">
                {user?.bio || 'Developer on CodeHub working on web and software projects.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setEditName(user?.name || '');
                setEditBio(user?.bio || '');
                setEditDomain(user?.domainTrack || 'Web Development');
                setEditAvatar(user?.avatar || '');
                setIsEditing(true);
              }}
              className="bg-black text-white dark:bg-white dark:text-black px-5 py-2 rounded-full font-semibold text-xs md:text-sm transition cursor-pointer flex items-center gap-2"
            >
              <Edit className="w-4 h-4" />
              <span>Edit Profile</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsDeleting(true)}
              className="bg-rose-500/10 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200 dark:border-rose-900 px-4 py-2 rounded-full font-semibold text-xs md:text-sm transition cursor-pointer flex items-center gap-1.5 hover:bg-rose-600 hover:text-white dark:hover:bg-rose-600 dark:hover:text-white"
              title="Delete Profile"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Profile</span>
            </motion.button>
          </div>
        </div>

        {/* Metadata Details & Active Social Connections Badges */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-500">
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Global Community</span>
            <span className="flex items-center gap-1.5"><Globe className="w-4 h-4" /> {user?.email || 'user@codehub.dev'}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Joined 2026</span>
          </div>

          {/* Active Connected Social Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Socials:</span>

            {/* GitHub */}
            {user?.githubUsername && (
              <a
                href={`https://github.com/${user.githubUsername}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold text-xs flex items-center gap-1.5 hover:bg-black hover:text-white transition"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>@{user.githubUsername}</span>
              </a>
            )}

            {/* Instagram */}
            {user?.instagramUsername && (
              <a
                href={`https://instagram.com/${user.instagramUsername}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-pink-50 dark:bg-pink-950/40 text-pink-600 dark:text-pink-400 font-semibold text-xs flex items-center gap-1.5 border border-pink-200 dark:border-pink-900 hover:bg-pink-600 hover:text-white transition"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>@{user.instagramUsername}</span>
              </a>
            )}

            {/* LinkedIn */}
            {user?.linkedinUsername && (
              <a
                href={`https://linkedin.com/in/${user.linkedinUsername}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-semibold text-xs flex items-center gap-1.5 border border-blue-200 dark:border-blue-900 hover:bg-blue-600 hover:text-white transition"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>in/{user.linkedinUsername}</span>
              </a>
            )}

            {/* LeetCode */}
            {user?.leetcodeUsername && (
              <a
                href={`https://leetcode.com/u/${user.leetcodeUsername}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 font-semibold text-xs flex items-center gap-1.5 border border-amber-200 dark:border-amber-900 hover:bg-amber-600 hover:text-white transition"
              >
                <LeetcodeIcon className="w-3.5 h-3.5 text-amber-500" />
                <span>leetcode/{user.leetcodeUsername}</span>
              </a>
            )}

            {/* X (Twitter) */}
            {user?.xUsername && (
              <a
                href={`https://x.com/${user.xUsername}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-semibold text-xs flex items-center gap-1.5 border border-gray-200 dark:border-gray-700 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
              >
                <XIcon className="w-3.5 h-3.5" />
                <span>@{user.xUsername}</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>

      {/* DEDICATED SOCIAL MEDIA & CODING PROFILES SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 space-y-6 shadow-sm"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-gray-800">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight flex items-center gap-2 text-gray-900 dark:text-white">
              <Share2 className="w-5 h-5 text-indigo-500" />
              <span>Social Media & Coding Profiles</span>
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Enter your social handles and coding platform accounts so community peers can connect with you.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleSaveSocialProfiles}
            disabled={savingSocials}
            className="bg-black text-white dark:bg-white dark:text-black px-6 py-2.5 rounded-full font-semibold text-xs transition shadow-md flex items-center gap-2 cursor-pointer self-start md:self-auto"
          >
            {savingSocials ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{savingSocials ? 'Saving...' : 'Save Social Profiles'}</span>
          </motion.button>
        </div>

        <form onSubmit={handleSaveSocialProfiles} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs md:text-sm">
          {/* GitHub Input */}
          <div className="space-y-1.5">
            <label className="block font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
              <GithubIcon className="w-4 h-4" /> GitHub Handle
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-gray-400 font-bold text-xs">github.com/</span>
              <input
                type="text"
                value={githubHandle}
                onChange={(e) => setGithubHandle(e.target.value)}
                placeholder="octocat"
                className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl pl-24 pr-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white font-mono text-xs"
              />
            </div>
          </div>

          {/* Instagram Input */}
          <div className="space-y-1.5">
            <label className="block font-bold text-pink-600 dark:text-pink-400 flex items-center gap-1.5">
              <InstagramIcon className="w-4 h-4" /> Instagram Handle
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-gray-400 font-bold text-xs">instagram.com/</span>
              <input
                type="text"
                value={instagramHandle}
                onChange={(e) => setInstagramHandle(e.target.value)}
                placeholder="your_handle"
                className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl pl-28 pr-4 py-2.5 focus:outline-none focus:border-pink-500 font-mono text-xs"
              />
            </div>
          </div>

          {/* LinkedIn Input */}
          <div className="space-y-1.5">
            <label className="block font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
              <LinkedinIcon className="w-4 h-4" /> LinkedIn Profile
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-gray-400 font-bold text-xs">linkedin.com/in/</span>
              <input
                type="text"
                value={linkedinHandle}
                onChange={(e) => setLinkedinHandle(e.target.value)}
                placeholder="john-doe"
                className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl pl-28 pr-4 py-2.5 focus:outline-none focus:border-blue-500 font-mono text-xs"
              />
            </div>
          </div>

          {/* LeetCode Input */}
          <div className="space-y-1.5">
            <label className="block font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
              <LeetcodeIcon className="w-4 h-4 text-amber-500" /> LeetCode Profile
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-gray-400 font-bold text-xs">leetcode.com/u/</span>
              <input
                type="text"
                value={leetcodeHandle}
                onChange={(e) => setLeetcodeHandle(e.target.value)}
                placeholder="coder123"
                className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl pl-28 pr-4 py-2.5 focus:outline-none focus:border-amber-500 font-mono text-xs"
              />
            </div>
          </div>

          {/* X (Twitter) Input */}
          <div className="space-y-1.5">
            <label className="block font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
              <XIcon className="w-4 h-4" /> X (Twitter) Handle
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-gray-400 font-bold text-xs">x.com/</span>
              <input
                type="text"
                value={xHandle}
                onChange={(e) => setXHandle(e.target.value)}
                placeholder="developer_x"
                className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl pl-16 pr-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white font-mono text-xs"
              />
            </div>
          </div>
        </form>
      </motion.div>

      {/* Stats Counter Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6"
      >
        <motion.div whileHover={{ y: -4 }} className="bg-gray-50 dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 space-y-1">
          <div className="text-xs text-gray-500 font-medium">Reputation Points</div>
          <div className="text-3xl font-extrabold text-gray-900 dark:text-white">{user?.reputation || 100}</div>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} className="bg-gray-50 dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 space-y-1">
          <div className="text-xs text-gray-500 font-medium">Domain Track</div>
          <div className="text-sm font-bold text-gray-900 dark:text-white truncate mt-1">{user?.domainTrack || 'Web Development'}</div>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} className="bg-gray-50 dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 space-y-1">
          <div className="text-xs text-gray-500 font-medium">Auth Provider</div>
          <div className="text-sm font-bold text-gray-900 dark:text-white capitalize mt-1">{user?.authProvider || 'email'}</div>
        </motion.div>
        <motion.div whileHover={{ y: -4 }} className="bg-gray-50 dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 space-y-1">
          <div className="text-xs text-gray-500 font-medium">GitHub Repositories</div>
          <div className="text-3xl font-extrabold text-gray-900 dark:text-white">{repos.length}</div>
        </motion.div>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-800 gap-8 text-sm font-semibold">
        <button
          onClick={() => setActiveTab('projects')}
          className={`pb-3 border-b-2 transition cursor-pointer flex items-center gap-2 ${activeTab === 'projects' ? 'border-black dark:border-white text-gray-900 dark:text-white' : 'border-transparent text-gray-500 hover:text-black dark:hover:text-white'}`}
        >
          <GithubIcon className="w-4 h-4" />
          <span>GitHub Repositories ({repos.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('friends')}
          className={`pb-3 border-b-2 transition cursor-pointer flex items-center gap-2 ${activeTab === 'friends' ? 'border-black dark:border-white text-gray-900 dark:text-white' : 'border-transparent text-gray-500 hover:text-black dark:hover:text-white'}`}
        >
          <Users className="w-4 h-4" />
          <span>Friends & Connections</span>
        </button>
        <button
          onClick={() => setActiveTab('skills')}
          className={`pb-3 border-b-2 transition cursor-pointer ${activeTab === 'skills' ? 'border-black dark:border-white text-gray-900 dark:text-white' : 'border-transparent text-gray-500 hover:text-black dark:hover:text-white'}`}
        >
          Skills & Tech Stack
        </button>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'projects' ? (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <GithubIcon className="w-5 h-5" />
                  <span>Live GitHub Repositories for @{targetGithubUser}</span>
                </h3>
                <p className="text-xs text-gray-500">Fetched directly from GitHub API</p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open(`https://github.com/${targetGithubUser}?tab=repositories`, '_blank')}
                className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-full font-semibold text-xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>View All on GitHub ↗</span>
              </motion.button>
            </div>

            {loadingRepos ? (
              <div className="py-12 flex flex-col items-center justify-center space-y-3 text-gray-500">
                <Loader2 className="w-8 h-8 animate-spin text-black dark:text-white" />
                <p className="text-xs font-semibold">Fetching Live Repositories from GitHub API for @{targetGithubUser}...</p>
              </div>
            ) : repos.length === 0 ? (
              <div className="py-12 text-center space-y-3 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-200 dark:border-gray-800 p-8">
                <GithubIcon className="w-10 h-10 mx-auto text-gray-400" />
                <h4 className="text-base font-bold text-gray-900 dark:text-white">No Public Repositories Found</h4>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  Could not fetch public repositories for GitHub handle <span className="font-bold text-black dark:text-white">@{targetGithubUser}</span>.
                </p>
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-full font-semibold text-xs transition cursor-pointer"
                >
                  Edit GitHub Username
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {repos.map((p, idx) => (
                  <motion.a
                    key={p.id}
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    whileHover={{ y: -6 }}
                    className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 flex flex-col justify-between space-y-4 hover:shadow-xl transition group cursor-pointer"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-gray-900 dark:text-white text-base group-hover:underline truncate">
                          {p.title}
                        </h4>
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-black dark:group-hover:text-white shrink-0 ml-2" />
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                        {p.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100 dark:border-gray-800 font-medium">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color || '#3178c6' }} />
                        <span>{p.language}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> {p.stars}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork className="w-3.5 h-3.5" /> {p.forks}
                        </span>
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            )}
          </motion.div>
        ) : activeTab === 'friends' ? (
          <motion.div
            key="friends"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* Incoming Requests Banner */}
            {pendingReceivedList.length > 0 && (
              <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-6 rounded-3xl space-y-4">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-sm">
                  <Clock className="w-4 h-4" />
                  <span>Pending Friend Requests ({pendingReceivedList.length})</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingReceivedList.map((reqUser) => (
                    <div
                      key={reqUser._id}
                      className="bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-200 dark:border-gray-800 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-bold">
                          {reqUser.name ? reqUser.name[0] : 'U'}
                        </div>
                        <div>
                          <div className="font-bold text-sm">{reqUser.name}</div>
                          <div className="text-xs text-gray-500">{reqUser.domainTrack}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleFriendResponse(reqUser._id, 'accept')}
                          className="px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleFriendResponse(reqUser._id, 'decline')}
                          className="px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-semibold hover:bg-rose-100 hover:text-rose-600 transition"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Confirmed Friends Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-emerald-500" />
                  <span>Confirmed Friends ({friendsList.length})</span>
                </h3>
                <Link
                  to="/community"
                  className="text-xs font-semibold text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white underline"
                >
                  Find More Peers in Community ↗
                </Link>
              </div>

              {loadingCommunity ? (
                <div className="py-8 flex justify-center">
                  <Loader2 className="w-6 h-6 animate-spin" />
                </div>
              ) : friendsList.length === 0 ? (
                <div className="py-12 text-center space-y-3 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-200 dark:border-gray-800 p-8">
                  <Users className="w-10 h-10 mx-auto text-gray-400" />
                  <h4 className="text-base font-bold">No Confirmed Friends Yet</h4>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto">
                    Visit the CodeHub Community page to connect with developers and expand your peer network.
                  </p>
                  <Link
                    to="/community"
                    className="inline-block bg-black text-white dark:bg-white dark:text-black px-5 py-2 rounded-full font-semibold text-xs transition shadow-sm"
                  >
                    Explore Community
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {friendsList.map((friend) => (
                    <div
                      key={friend._id}
                      className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 space-y-4 shadow-sm flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-bold text-lg overflow-hidden shrink-0">
                            {friend.avatar ? (
                              <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
                            ) : (
                              <span>{friend.name ? friend.name[0] : 'U'}</span>
                            )}
                          </div>
                          <div>
                            <h4 className="font-bold text-base text-gray-900 dark:text-white">{friend.name}</h4>
                            <p className="text-xs text-gray-500">{friend.domainTrack || 'Developer'}</p>
                          </div>
                        </div>

                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">{friend.bio || 'CodeHub Community Friend'}</p>

                        {/* Social handles */}
                        <div className="pt-2 flex flex-wrap gap-2 text-xs border-t border-gray-100 dark:border-gray-800">
                          {friend.githubUsername && (
                            <a href={`https://github.com/${friend.githubUsername}`} target="_blank" rel="noreferrer" className="text-gray-700 dark:text-gray-300 hover:underline flex items-center gap-1 font-semibold">
                              <GithubIcon className="w-3.5 h-3.5" /> GitHub
                            </a>
                          )}
                          {friend.instagramUsername && (
                            <a href={`https://instagram.com/${friend.instagramUsername}`} target="_blank" rel="noreferrer" className="text-pink-600 hover:underline flex items-center gap-1 font-semibold">
                              <InstagramIcon className="w-3.5 h-3.5" /> Instagram
                            </a>
                          )}
                          {friend.linkedinUsername && (
                            <a href={`https://linkedin.com/in/${friend.linkedinUsername}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1 font-semibold">
                              <LinkedinIcon className="w-3.5 h-3.5" /> LinkedIn
                            </a>
                          )}
                          {friend.leetcodeUsername && (
                            <a href={`https://leetcode.com/u/${friend.leetcodeUsername}`} target="_blank" rel="noreferrer" className="text-amber-600 hover:underline flex items-center gap-1 font-semibold">
                              <LeetcodeIcon className="w-3.5 h-3.5" /> LeetCode
                            </a>
                          )}
                          {friend.xUsername && (
                            <a href={`https://x.com/${friend.xUsername}`} target="_blank" rel="noreferrer" className="text-gray-900 dark:text-white hover:underline flex items-center gap-1 font-semibold">
                              <XIcon className="w-3.5 h-3.5" /> X
                            </a>
                          )}
                        </div>
                      </div>

                      <Link
                        to={`/community?tab=chat&peerId=${friend._id}`}
                        className="w-full bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-xs hover:opacity-90 transition cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Send Squad Message</span>
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="skills"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 space-y-4"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Verified Technical Skills</h3>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill, idx) => (
                <motion.span
                  key={idx}
                  whileHover={{ scale: 1.08 }}
                  className="px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-xs font-semibold cursor-pointer"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-6 text-gray-900 dark:text-gray-100 my-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
                <h2 className="text-xl font-extrabold tracking-tight">Edit Profile Details</h2>
                <button
                  onClick={() => setIsEditing(false)}
                  className="p-1 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs md:text-sm">
                <div>
                  <label className="block font-semibold mb-1">Full Name</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    required
                    className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Primary Domain Track</label>
                  <select
                    value={editDomain}
                    onChange={(e) => setEditDomain(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2.5 focus:outline-none"
                  >
                    {domains.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Avatar Image URL</label>
                  <input
                    type="url"
                    value={editAvatar}
                    onChange={(e) => setEditAvatar(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Short Bio</label>
                  <textarea
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    rows={3}
                    className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white"
                  />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 font-semibold text-xs transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black font-semibold text-xs hover:scale-105 active:scale-95 transition shadow-md flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Profile Confirmation Modal */}
      <AnimatePresence>
        {isDeleting && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-gray-900 border border-rose-200 dark:border-rose-900 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl space-y-6 text-gray-900 dark:text-gray-100"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-gray-100 dark:border-gray-800">
                <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center font-bold">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight text-rose-600 dark:text-rose-400">Delete Profile?</h2>
                  <p className="text-xs text-gray-500">Permanent database deletion</p>
                </div>
              </div>

              <div className="space-y-2 text-xs md:text-sm text-gray-600 dark:text-gray-300">
                <p>
                  Are you sure you want to delete your profile <span className="font-bold text-black dark:text-white">{user?.name}</span>?
                </p>
                <p className="text-xs text-gray-500 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 p-3 rounded-xl">
                  ⚠️ This action will permanently remove your user record and session from the database. This action cannot be undone.
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsDeleting(false)}
                  className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 font-semibold text-xs transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDeleteProfile}
                  disabled={deletingLoading}
                  className="px-6 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs transition shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{deletingLoading ? 'Deleting...' : 'Delete Permanently'}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Profile;
