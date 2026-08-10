import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-black py-16 w-full mt-24 border-t border-gray-100 dark:border-white/10 transition-colors duration-300">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-8 md:px-20 max-w-7xl mx-auto">
        <div>
          <Link to="/" className="text-2xl font-extrabold text-gray-900 dark:text-white inline-block">
            CodeHub®
          </Link>
          <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-xs text-sm leading-relaxed">
            A space for coders to learn, build, collaborate, and grow together.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Explore</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
            <li>
              <Link to="/teammates" className="hover:text-black dark:hover:text-white transition-colors">
                Community
              </Link>
            </li>
            <li>
              <Link to="/qa" className="hover:text-black dark:hover:text-white transition-colors">
                Questions
              </Link>
            </li>
            <li>
              <Link to="/tasks" className="hover:text-black dark:hover:text-white transition-colors">
                Projects
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-black dark:hover:text-white transition-colors">
                Tech News
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Connect</h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
            <li>
              <a
                href="https://www.instagram.com/accounts/login/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-black dark:hover:text-white transition-colors"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/login"
                target="_blank"
                rel="noreferrer"
                className="hover:text-black dark:hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://github.com/login"
                target="_blank"
                rel="noreferrer"
                className="hover:text-black dark:hover:text-white transition-colors"
              >
                GitHub
              </a>
            </li>
            <li>
              <a href="mailto:contact@codehub.dev" className="hover:text-black dark:hover:text-white transition-colors">
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-800 mt-12 pt-6 text-center text-gray-500 dark:text-gray-400 text-xs md:text-sm">
        © 2026 CodeHub®. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
