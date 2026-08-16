import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Moon, Sun, Menu, X, LogOut, User as UserIcon, Bell, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../store/useAppStore';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme, user, token, logout } = useAppStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pendingRequestsCount, setPendingRequestsCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 24) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch pending incoming friend requests for notification badge
  useEffect(() => {
    if (!user || !token) {
      setPendingRequestsCount(0);
      return;
    }

    const fetchPendingCount = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/users', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          const usersData = await res.json();
          const incoming = usersData.filter((u) => u.relationship === 'pending_received');
          setPendingRequestsCount(incoming.length);
        }
      } catch (err) {
        console.warn('Navbar notification badge fetch notice:', err.message);
      }
    };

    fetchPendingCount();
    const interval = setInterval(fetchPendingCount, 15000); // refresh every 15s
    return () => clearInterval(interval);
  }, [user, token, location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/signin');
  };

  const navLinks = [
    { label: 'Community', path: '/community', badge: pendingRequestsCount },
    { label: 'Projects', path: '/tasks' },
    { label: 'Tech News', path: '/news' },
    { label: 'Questions', path: '/qa' },
  ];

  return (
    <header
      className={`flex items-center justify-between px-6 md:px-14 py-4 md:py-5 sticky top-0 z-40 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-all duration-300 ${
        scrolled ? 'shadow-md shadow-black/5' : ''
      }`}
      id="mainNav"
    >
      {/* Brand Logo - Routes to Landing Page & Scrolls to top */}
      <Link 
        to="/" 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
        className="flex items-center gap-2 cursor-pointer"
      >
        <span className="w-8 h-8 rounded-lg bg-black text-white dark:bg-neutral-900 dark:text-white flex items-center justify-center shadow-xs">
          <Code2 className="w-4 h-4 text-white" />
        </span>
        <span className="text-xl md:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          CodeHub®
        </span>
      </Link>

      {/* Desktop Navigation - Moves directly to respective pages */}
      <nav className="hidden md:flex space-x-10 text-gray-600 dark:text-gray-400 text-sm md:text-base font-medium ml-10">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`transition-colors hover:text-black dark:hover:text-white relative py-1 flex items-center gap-1.5 ${
                isActive ? 'text-black dark:text-white font-bold' : ''
              }`}
            >
              <span>{link.label}</span>
              {Boolean(link.badge) && link.badge > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-extrabold rounded-full bg-rose-500 text-white animate-pulse shadow-sm">
                  {link.badge}
                </span>
              )}
              {isActive && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-black dark:bg-white rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Actions */}
      <div className="flex items-center space-x-4">
        {/* Dark Mode Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none cursor-pointer"
          aria-label="Toggle Dark Mode"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 text-amber-400 transition-transform duration-300 hover:rotate-45" />
          ) : (
            <Moon className="w-5 h-5 text-gray-800 dark:text-gray-200 transition-transform duration-300 hover:-rotate-12" />
          )}
        </button>

        {user ? (
          <div className="flex items-center space-x-3">
            <Link
              to="/profile"
              className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-3.5 py-1.5 rounded-full hover:opacity-90 transition"
            >
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full object-cover" />
              ) : (
                <div className="w-6 h-6 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-xs font-bold">
                  {user.name ? user.name[0].toUpperCase() : 'U'}
                </div>
              )}
              <span className="text-xs font-bold text-gray-900 dark:text-white max-w-[100px] truncate">
                {user.name || 'Profile'}
              </span>
            </Link>

            <button
              onClick={handleLogout}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 transition cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <Link
              to="/signin"
              className="text-xs md:text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
            >
              Sign In
            </Link>

            <Link
              to="/signup"
              className="bg-black text-white dark:bg-white dark:text-black px-5 py-2 rounded-full font-semibold text-xs md:text-sm hover:opacity-90 hover:scale-105 active:scale-95 transition-all shadow-sm"
            >
              Join Now
            </Link>
          </div>
        )}

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 relative"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          {pendingRequestsCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-6 py-6 space-y-4 shadow-xl z-50 overflow-hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between w-full text-left text-base font-semibold py-2 border-b border-gray-100 dark:border-gray-800 ${
                  location.pathname === link.path
                    ? 'text-black dark:text-white font-extrabold'
                    : 'text-gray-700 dark:text-gray-200'
                }`}
              >
                <span>{link.label}</span>
                {Boolean(link.badge) && link.badge > 0 && (
                  <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-rose-500 text-white">
                    {link.badge} pending
                  </span>
                )}
              </Link>
            ))}
            <div className="pt-2 flex justify-between items-center">
              {user ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileOpen(false);
                  }}
                  className="text-sm font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              ) : (
                <>
                  <Link
                    to="/signin"
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-semibold text-gray-600 dark:text-gray-400"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="bg-black text-white dark:bg-white dark:text-black px-5 py-2 rounded-full text-xs font-semibold"
                  >
                    Join Now
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
