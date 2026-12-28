import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  MapPin,
  Award,
  ExternalLink,
  Star,
  GitFork,
  Loader2,
  UserPlus,
  MessageSquare,
  Check,
  Code2,
} from 'lucide-react';
import { API_URL } from '../lib/api';

const GithubIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const UserProfileModal = ({ peer, onClose, onRequestMatch, onAcceptMatch, onChat }) => {
  const [repos, setRepos] = useState([]);
  const [loadingRepos, setLoadingRepos] = useState(false);

  useEffect(() => {
    if (!peer?.githubUsername) {
      setRepos([]);
      return;
    }

    let isMounted = true;
    const fetchRepos = async () => {
      setLoadingRepos(true);
      try {
        const res = await fetch(`${API_URL}/api/github/repos/${peer.githubUsername}`);
        if (res.ok && isMounted) {
          const data = await res.json();
          setRepos(Array.isArray(data) ? data.slice(0, 6) : []);
        }
      } catch {
        // ignore repo fetch failure
      } finally {
        if (isMounted) setLoadingRepos(false);
      }
    };

    fetchRepos();
    return () => {
      isMounted = false;
    };
  }, [peer?.githubUsername]);

  if (!peer) return null;

  const initials = peer.name
    ? peer.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'DEV';

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl max-w-2xl w-full shadow-2xl text-gray-900 dark:text-gray-100 max-h-[calc(100vh-2rem)] flex flex-col overflow-hidden"
        >
          {/* Fixed Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-neutral-800 shrink-0">
            <span className="text-xs font-mono font-extrabold uppercase tracking-widest text-gray-400">
              Developer Profile
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-neutral-800 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            {/* Profile Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-2xl font-extrabold overflow-hidden shrink-0 border border-gray-200 dark:border-neutral-700">
                {peer.avatar ? (
                  <img src={peer.avatar} alt={peer.name} className="w-full h-full object-cover" />
                ) : (
                  <span>{initials}</span>
                )}
              </div>
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight truncate">{peer.name}</h2>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gray-100 dark:bg-neutral-800 text-gray-800 dark:text-gray-200">
                    {peer.domainTrack || 'Web Development'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {peer.location || 'Global Community'}
                  </span>
                  <span className="flex items-center gap-1 text-amber-500 font-bold">
                    <Award className="w-3.5 h-3.5" />
                    {peer.reputation || 100} Aura
                  </span>
                </div>
                {peer.bio && (
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed pt-1">
                    {peer.bio}
                  </p>
                )}
              </div>
            </div>

            {/* Technical Skills */}
            {Array.isArray(peer.skills) && peer.skills.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Skills & Stack</span>
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {peer.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-gray-100 dark:bg-neutral-800 text-xs font-semibold text-gray-800 dark:text-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Social & Coding Profiles */}
            {(peer.githubUsername ||
              peer.linkedinUsername ||
              peer.leetcodeUsername ||
              peer.codeforcesUsername ||
              peer.instagramUsername ||
              peer.xUsername) && (
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-extrabold uppercase tracking-wider text-gray-400">
                  Connected Profiles
                </h3>
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  {peer.githubUsername && (
                    <a
                      href={`https://github.com/${peer.githubUsername}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-full bg-gray-100 dark:bg-neutral-800 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition flex items-center gap-1.5"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>@{peer.githubUsername}</span>
                    </a>
                  )}
                  {peer.linkedinUsername && (
                    <a
                      href={`https://linkedin.com/in/${peer.linkedinUsername}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition"
                    >
                      LinkedIn
                    </a>
                  )}
                  {peer.leetcodeUsername && (
                    <a
                      href={`https://leetcode.com/u/${peer.leetcodeUsername}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-600 hover:text-white transition"
                    >
                      LeetCode: {peer.leetcodeUsername}
                    </a>
                  )}
                  {peer.codeforcesUsername && (
                    <a
                      href={`https://codeforces.com/profile/${peer.codeforcesUsername}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 hover:bg-sky-600 hover:text-white transition"
                    >
                      Codeforces: {peer.codeforcesUsername}
                    </a>
                  )}
                  {peer.instagramUsername && (
                    <a
                      href={`https://instagram.com/${peer.instagramUsername}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400 hover:bg-pink-600 hover:text-white transition"
                    >
                      @{peer.instagramUsername}
                    </a>
                  )}
                  {peer.xUsername && (
                    <a
                      href={`https://x.com/${peer.xUsername}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-full bg-gray-100 dark:bg-neutral-800 hover:bg-black hover:text-white transition"
                    >
                      X: @{peer.xUsername}
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* GitHub Repositories */}
            {peer.githubUsername && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>Public Repositories (@{peer.githubUsername})</span>
                  </h3>
                  <a
                    href={`https://github.com/${peer.githubUsername}?tab=repositories`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold hover:underline flex items-center gap-1"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {loadingRepos ? (
                  <div className="py-6 flex justify-center text-gray-400">
                    <Loader2 className="w-5 h-5 animate-spin" />
                  </div>
                ) : repos.length === 0 ? (
                  <p className="text-xs text-gray-500">No public repositories found.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {repos.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3.5 rounded-2xl bg-gray-50 dark:bg-black border border-gray-200 dark:border-neutral-800 hover:border-black dark:hover:border-white transition space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-xs truncate">{repo.title}</span>
                          <ExternalLink className="w-3 h-3 text-gray-400 shrink-0" />
                        </div>
                        <p className="text-[11px] text-gray-500 line-clamp-2">{repo.desc}</p>
                        <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1">
                          <span>{repo.language}</span>
                          <span className="flex items-center gap-2">
                            <span className="flex items-center gap-0.5">
                              <Star className="w-3 h-3 text-amber-500" />
                              {repo.stars}
                            </span>
                            <span className="flex items-center gap-0.5">
                              <GitFork className="w-3 h-3" />
                              {repo.forks}
                            </span>
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Fixed Action Footer */}
          <div className="px-6 py-4 border-t border-gray-100 dark:border-neutral-800 flex items-center justify-end gap-3 shrink-0 bg-white dark:bg-neutral-900">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-gray-200 dark:border-neutral-700 text-xs font-semibold cursor-pointer"
            >
              Close
            </button>

            {peer.relationship === 'friends' && onChat && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onChat(peer);
                }}
                className="px-5 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black text-xs font-extrabold flex items-center gap-1.5 cursor-pointer hover:opacity-90 transition"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message Teammate</span>
              </button>
            )}

            {peer.relationship === 'pending_received' && onAcceptMatch && (
              <button
                type="button"
                onClick={() => {
                  onAcceptMatch(peer._id, peer.name);
                  onClose();
                }}
                className="px-5 py-2 rounded-full bg-emerald-500 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer hover:bg-emerald-600 transition"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Accept Match</span>
              </button>
            )}

            {peer.relationship === 'none' && onRequestMatch && (
              <button
                type="button"
                onClick={() => {
                  onRequestMatch(peer._id, peer.name);
                  onClose();
                }}
                className="px-5 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black text-xs font-extrabold flex items-center gap-1.5 cursor-pointer hover:opacity-90 transition"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Send Match Request</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default UserProfileModal;
