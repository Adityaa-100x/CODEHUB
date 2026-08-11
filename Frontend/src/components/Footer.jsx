import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Code, Globe, Terminal } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-gray-900 text-gray-600 dark:text-gray-400 text-xs sm:text-sm py-16 px-6 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-gray-200 dark:border-gray-900">
          {/* Brand & System Status Column */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-gray-900 dark:text-white font-tagline tracking-tight">
              <span className="w-8 h-8 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-mono text-sm">
                &lt;&gt;
              </span>
              <span>CodeHub®</span>
            </Link>

            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm font-sans">
              The premier collaborative platform for student developers, hackathon squads, capstone teams, and open source builders.
            </p>
          </div>

          {/* Column 1: Platform */}
          <div className="space-y-3">
            <h4 className="font-tagline font-extrabold text-xs uppercase tracking-widest text-gray-900 dark:text-white">Platform</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/teammates" className="hover:text-black dark:hover:text-white transition-colors">
                  Teammate Matchmaker
                </Link>
              </li>
              <li>
                <Link to="/tasks" className="hover:text-black dark:hover:text-white transition-colors">
                  Sprint Kanban Workspaces
                </Link>
              </li>
              <li>
                <Link to="/qa" className="hover:text-black dark:hover:text-white transition-colors">
                  Dev Q&A Community
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-black dark:hover:text-white transition-colors">
                  Tech News & Pulse
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Explore Tracks */}
          <div className="space-y-3">
            <h4 className="font-tagline font-extrabold text-xs uppercase tracking-widest text-gray-900 dark:text-white">Explore Tracks</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/teammates?domain=Web%20Development" className="hover:text-black dark:hover:text-white transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/teammates?domain=AI%20%26%20ML" className="hover:text-black dark:hover:text-white transition-colors">
                  AI & Machine Learning
                </Link>
              </li>
              <li>
                <Link to="/teammates?domain=App%20Dev" className="hover:text-black dark:hover:text-white transition-colors">
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link to="/teammates?domain=Cybersecurity" className="hover:text-black dark:hover:text-white transition-colors">
                  Cybersecurity & CTF
                </Link>
              </li>
              <li>
                <Link to="/teammates?domain=Open%20Source" className="hover:text-black dark:hover:text-white transition-colors">
                  Open Source Squads
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect & Legal */}
          <div className="space-y-3">
            <h4 className="font-tagline font-extrabold text-xs uppercase tracking-widest text-gray-900 dark:text-white">Connect</h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-black dark:hover:text-white transition-colors">
                  GitHub Community
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-black dark:hover:text-white transition-colors">
                  LinkedIn Chapter
                </a>
              </li>
              <li>
                <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-black dark:hover:text-white transition-colors">
                  X / Twitter
                </a>
              </li>
              <li>
                <a href="mailto:contact@codehub.dev" className="hover:text-black dark:hover:text-white transition-colors">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Rights Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-500 dark:text-gray-400">
          <p>© 2026 CodeHub Inc. All rights reserved. Built for student developers worldwide.</p>
          <div className="flex items-center gap-6 text-xs">
            <span className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">Security Standards</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
