import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useAppStore } from '../../store/useAppStore';
import { API_URL } from '../../lib/api';
import { signInWithGoogleFirebase, signInWithGitHubFirebase } from '../../lib/firebase';

const SignIn = () => {
  const navigate = useNavigate();
  const { setAuth } = useAppStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [notRegisteredUser, setNotRegisteredUser] = useState(false);

  const API_BASE = `${API_URL}/api/auth`;

  // Handle Standard Email/Password Sign In
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter your email and password.');
      return;
    }

    setLoading(true);
    setNotRegisteredUser(false);
    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (res.status === 404 || data.notRegistered) {
          setNotRegisteredUser(true);
          toast.error(data.message || 'No account found with this email. Please sign up first.', {
            action: {
              label: 'Sign Up',
              onClick: () => navigate('/signup'),
            },
            duration: 6000,
          });
          return;
        }
        throw new Error(data.message || 'Failed to sign in.');
      }

      setAuth(data, data.token);
      toast.success(`Welcome back, ${data.name}!`);
      navigate('/profile');
    } catch (err) {
      console.error('Sign In Error:', err);
      toast.error(err.message || 'Failed to sign in.');
    } finally {
      setLoading(false);
    }
  };

  // Handle Enterprise Google OAuth Sign In (Mode = 'login')
  const handleGoogleSignIn = async () => {
    setLoading(true);
    setNotRegisteredUser(false);
    try {
      const firebaseUser = await signInWithGoogleFirebase();

      const res = await fetch(`${API_BASE}/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...firebaseUser, mode: 'login' }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (res.status === 404 || data.notRegistered) {
          setNotRegisteredUser(true);
          toast.error(data.message || 'No account found for this Google email. Please sign up first.', {
            action: {
              label: 'Sign Up',
              onClick: () => navigate('/signup'),
            },
            duration: 6000,
          });
          return;
        }
        throw new Error(data.message || 'Google sign in failed.');
      }

      setAuth(data, data.token);
      toast.success(`Welcome back, ${data.name}!`);
      navigate('/profile');
    } catch (err) {
      console.error('Google Sign In Error:', err);
      if (err.code === 'auth/popup-closed-by-user') {
        toast.info('Google Sign-in popup was closed.');
      } else {
        toast.error(err.message || 'Failed to sign in with Google.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle Enterprise GitHub OAuth Sign In (Mode = 'login')
  const handleGitHubSignIn = async () => {
    setLoading(true);
    setNotRegisteredUser(false);
    try {
      const firebaseUser = await signInWithGitHubFirebase();

      const res = await fetch(`${API_BASE}/github`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...firebaseUser, mode: 'login' }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (res.status === 404 || data.notRegistered) {
          setNotRegisteredUser(true);
          toast.error(data.message || 'No account found for this GitHub account. Please sign up first.', {
            action: {
              label: 'Sign Up',
              onClick: () => navigate('/signup'),
            },
            duration: 6000,
          });
          return;
        }
        throw new Error(data.message || 'GitHub sign in failed.');
      }

      setAuth(data, data.token);
      toast.success(`Welcome back, ${data.name}!`);
      navigate('/profile');
    } catch (err) {
      console.error('GitHub Sign In Error:', err);
      if (err.code === 'auth/popup-closed-by-user') {
        toast.info('GitHub Sign-in popup was closed.');
      } else {
        toast.error(err.message || 'Failed to sign in with GitHub.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center px-6 py-12 bg-white dark:bg-black transition-colors duration-300">

      {/* Back to Home — top-left */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="absolute top-6 left-6"
      >
        <Link
          to="/"
          className="flex items-center gap-2 text-xs font-bold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-4 py-2 rounded-full shadow-sm hover:shadow-md transition-all group"
        >
          <motion.span
            className="inline-block"
            animate={{ x: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </motion.span>
          Back to Home
        </Link>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-8 rounded-3xl shadow-xl space-y-6"
      >
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Welcome back</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Sign in to access your CodeHub workspace</p>
        </div>

        {notRegisteredUser && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-xs text-amber-700 dark:text-amber-300 flex items-center justify-between gap-3 shadow-sm"
          >
            <span>You don't have an account yet. Please sign up to get started.</span>
            <Link
              to="/signup"
              className="font-bold underline shrink-0 hover:text-black dark:hover:text-white transition"
            >
              Sign Up &rarr;
            </Link>
          </motion.div>
        )}

        {/* OAuth Social Buttons */}
        <div className="space-y-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full bg-white dark:bg-black border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-semibold py-3 px-4 rounded-full text-xs sm:text-sm flex items-center justify-center gap-3 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={handleGitHubSignIn}
            disabled={loading}
            className="w-full bg-black text-white dark:bg-white dark:text-black font-semibold py-3 px-4 rounded-full text-xs sm:text-sm flex items-center justify-center gap-3 shadow-md hover:opacity-90 transition cursor-pointer"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span>Continue with GitHub</span>
          </motion.button>
        </div>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-gray-200 dark:border-gray-800 w-full" />
          <span className="bg-white dark:bg-gray-900 px-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider absolute">
            OR EMAIL
          </span>
        </div>

        {/* Email Sign In Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (notRegisteredUser) setNotRegisteredUser(false);
              }}
              placeholder="you@domain.com"
              required
              className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black dark:focus:border-white transition"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300">Password</label>
              <Link to="/forgot-password" className="text-xs text-gray-500 hover:underline">Forgot password?</Link>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (notRegisteredUser) setNotRegisteredUser(false);
              }}
              placeholder="••••••••"
              required
              className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black dark:focus:border-white transition"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white dark:bg-white dark:text-black font-semibold py-3 rounded-full text-sm transition shadow-md cursor-pointer mt-2"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </motion.button>
        </form>

        <p className="text-center text-xs text-gray-500">
          Don’t have an account?{' '}
          <Link to="/signup" className="font-semibold text-gray-900 dark:text-white hover:underline">
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default SignIn;
