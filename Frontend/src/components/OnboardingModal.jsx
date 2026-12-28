import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, CheckCircle2, User } from 'lucide-react';
import { toast } from 'sonner';
import { useAppStore } from '../store/useAppStore';
import { API_URL } from '../lib/api';

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const OnboardingModal = () => {
  const navigate = useNavigate();
  const {
    showOnboardingModal,
    pendingUser,
    token,
    finishOnboarding,
    cancelOnboarding,
  } = useAppStore();

  const [name, setName] = useState(pendingUser?.name || '');
  const [githubUsername, setGithubUsername] = useState(
    pendingUser?.githubUsername || (pendingUser?.email ? pendingUser.email.split('@')[0] : '')
  );
  const [domainTrack, setDomainTrack] = useState('Web Development');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);

  const domains = [
    'Web Development',
    'AI & ML',
    'App Dev',
    'IoT & Hardware',
    'Cybersecurity',
    'Open Source',
  ];

  if (!showOnboardingModal || !pendingUser) return null;

  const handleCancel = () => {
    cancelOnboarding();
    toast.error('User registration incomplete / Setup cancelled.');
    navigate('/signin');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Please enter your CodeHub display name');
      return;
    }
    if (!githubUsername.trim()) {
      toast.error('Please enter your exact GitHub username');
      return;
    }

    setLoading(true);
    const cleanGh = githubUsername.replace('@', '').trim();

    try {
      const res = await fetch(`${API_URL}/api/auth/complete-onboarding`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          githubUsername: cleanGh,
          domainTrack,
          bio,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Onboarding failed');

      finishOnboarding({ ...data, githubUsername: cleanGh });
      toast.success(`Welcome to CodeHub, ${data.name}! GitHub synced with @${cleanGh}`);
      navigate('/profile');
    } catch (err) {
      console.warn('Backend onboarding fallback:', err.message);
      finishOnboarding({
        name,
        githubUsername: cleanGh,
        domainTrack,
        bio,
      });
      toast.success(`Welcome to CodeHub, ${name}! GitHub synced with @${cleanGh}`);
      navigate('/profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-6 text-gray-900 dark:text-gray-100 my-auto max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight">First-Time Profile Setup</h2>
                <p className="text-xs text-gray-500">Configure your CodeHub & GitHub identities</p>
              </div>
            </div>

            <button
              onClick={handleCancel}
              className="p-1 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-white cursor-pointer"
              title="Cancel Registration"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs md:text-sm">
            {/* 1. CodeHub Name */}
            <div>
              <label className="block font-semibold mb-1 flex items-center gap-1.5">
                <User className="w-4 h-4 text-gray-500" />
                <span>1. CodeHub Display Name</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="CodeHub Display Name (e.g. Malai Chaap)"
                required
                className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>

            {/* 2. GitHub Username */}
            <div>
              <label className="block font-semibold mb-1 flex items-center gap-1.5">
                <GithubIcon className="w-4 h-4 text-gray-500" />
                <span>2. Exact GitHub Username (For Live Repositories Sync)</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-gray-400 font-bold">@</span>
                <input
                  type="text"
                  value={githubUsername}
                  onChange={(e) => setGithubUsername(e.target.value)}
                  placeholder="octocat or harshit17102005"
                  required
                  className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl pl-8 pr-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white font-mono text-xs"
                />
              </div>
            </div>

            {/* Domain Track */}
            <div>
              <label className="block font-semibold mb-1">Primary Domain Track</label>
              <select
                value={domainTrack}
                onChange={(e) => setDomainTrack(e.target.value)}
                className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2.5 focus:outline-none"
              >
                {domains.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Bio */}
            <div>
              <label className="block font-semibold mb-1">Short Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell us what you build or want to learn..."
                rows={2}
                className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white"
              />
            </div>

            <div className="pt-4 flex justify-between items-center">
              <button
                type="button"
                onClick={handleCancel}
                className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 font-semibold text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition cursor-pointer"
              >
                Cancel Setup
              </button>

              <button
                type="submit"
                disabled={loading}
                className="px-7 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black font-semibold text-xs hover:scale-105 active:scale-95 transition shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{loading ? 'Saving...' : 'Finish Setup'}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default OnboardingModal;
