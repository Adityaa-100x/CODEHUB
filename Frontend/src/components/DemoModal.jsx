import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Terminal, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const DemoModal = () => {
  const { isDemoOpen, setDemoOpen } = useAppStore();

  return (
    <AnimatePresence>
      {isDemoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDemoOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl bg-white dark:bg-[#0c0e14] border border-gray-200 dark:border-gray-800 rounded-3xl shadow-2xl overflow-hidden z-10 p-6 md:p-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-bold text-sm">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">CodeHub Platform Walkthrough</h3>
                  <p className="text-xs text-gray-500">Live preview of real-time developer collaboration</p>
                </div>
              </div>
              <button
                onClick={() => setDemoOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Preview */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Interactive Video Box */}
              <div className="md:col-span-2 aspect-video bg-black rounded-2xl overflow-hidden relative group flex items-center justify-center border border-gray-800 shadow-inner">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 z-10" />
                <img
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop"
                  alt="CodeHub Editor Preview"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                />
                <div className="relative z-20 text-center p-4">
                  <div className="w-16 h-16 rounded-full bg-white/90 text-black flex items-center justify-center mx-auto mb-3 shadow-xl group-hover:scale-110 transition-transform cursor-pointer">
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </div>
                  <p className="text-white font-semibold text-sm">Watch 2-Minute Interactive Demo</p>
                  <p className="text-xs text-gray-300 mt-1">See pair programming, tasks & Q&A in action</p>
                </div>
              </div>

              {/* Feature Highlights */}
              <div className="flex flex-col justify-between space-y-4">
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    <Zap className="w-4 h-4" />
                    <span>Real-time Sync</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    Instant updates on Kanban task boards, teammate status changes, and code commits.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Peer Reviews</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    Community QA badges and verified solution markers keep code quality high.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Zero Setup</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    Spin up project rooms with zero setup time using modern React workspaces.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-3">
              <button
                onClick={() => setDemoOpen(false)}
                className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs md:text-sm font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Close Preview
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DemoModal;
