import React from 'react';
import { Link } from 'react-router-dom';
import { Code2 } from 'lucide-react';
import { 
  FaGithub, 
  FaLinkedin, 
  FaXTwitter, 
  FaDiscord, 
  FaInstagram 
} from 'react-icons/fa6';

const Footer = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com',
      icon: FaGithub,
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      icon: FaLinkedin,
    },
    {
      name: 'X / Twitter',
      url: 'https://x.com',
      icon: FaXTwitter,
    },
    {
      name: 'Discord',
      url: 'https://discord.com',
      icon: FaDiscord,
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com',
      icon: FaInstagram,
    },
  ];

  return (
    <footer className="relative bg-white dark:bg-black border-t border-gray-200 dark:border-gray-900 text-gray-600 dark:text-gray-400 text-xs sm:text-sm pt-24 pb-10 md:pt-32 md:pb-12 px-6 sm:px-8 lg:px-12 transition-colors duration-300 overflow-hidden">
      {/* Subtle ambient gradient glow background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-gradient-to-t from-gray-200/50 dark:from-gray-800/30 to-transparent blur-3xl rounded-full opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col justify-between">
        {/* Unified Top Grid Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-12 pb-6">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <Link 
              to="/" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
              className="inline-flex items-center gap-2.5 text-2xl font-extrabold text-gray-900 dark:text-white font-tagline tracking-tight cursor-pointer"
            >
              <span className="w-9 h-9 rounded-xl bg-black text-white dark:bg-neutral-900 dark:text-white flex items-center justify-center shadow-md">
                <Code2 className="w-5 h-5 text-white" />
              </span>
              <span>CodeHub®</span>
            </Link>

            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed max-w-sm font-sans">
              The premier collaborative platform for student developers, hackathon squads, capstone teams, and open source builders.
            </p>
          </div>

          {/* Column 1: Platform */}
          <div className="space-y-3">
            <h4 className="font-tagline font-extrabold text-xs uppercase tracking-widest text-gray-900 dark:text-white">Platform</h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link to="/community" className="hover:text-black dark:hover:text-white transition-colors">
                  Teammate Matchmaker & Hub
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
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link to="/community?tab=matchmaker&domain=Web%20Development" className="hover:text-black dark:hover:text-white transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/community?tab=matchmaker&domain=AI%20%26%20ML" className="hover:text-black dark:hover:text-white transition-colors">
                  AI & Machine Learning
                </Link>
              </li>
              <li>
                <Link to="/community?tab=matchmaker&domain=App%20Dev" className="hover:text-black dark:hover:text-white transition-colors">
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link to="/community?tab=matchmaker&domain=Cybersecurity" className="hover:text-black dark:hover:text-white transition-colors">
                  Cybersecurity & CTF
                </Link>
              </li>
              <li>
                <Link to="/community?tab=matchmaker&domain=Open%20Source" className="hover:text-black dark:hover:text-white transition-colors">
                  Open Source Squads
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect Logos in One Line */}
          <div className="space-y-3">
            <h4 className="font-tagline font-extrabold text-xs uppercase tracking-widest text-gray-900 dark:text-white">Connect</h4>
            <div className="flex items-center gap-2 flex-nowrap pt-1 overflow-x-auto no-scrollbar">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="w-9 h-9 rounded-xl bg-black text-white dark:bg-neutral-900 dark:text-white flex items-center justify-center flex-shrink-0 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:bg-neutral-800 dark:hover:bg-neutral-800 group"
                  >
                    <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Fading Gradient CODEHUB Display Text seamlessly integrated inside the footer area */}
        <div className="mt-8 mb-4 flex justify-center items-center overflow-hidden select-none pointer-events-none">
          <span className="text-6xl sm:text-8xl md:text-[10rem] lg:text-[13rem] xl:text-[16rem] font-black tracking-tighter uppercase text-center leading-none bg-gradient-to-b from-gray-900 via-gray-700/30 to-transparent dark:from-white dark:via-white/20 dark:to-transparent bg-clip-text text-transparent transition-all duration-500">
            CODEHUB
          </span>
        </div>

        {/* Bottom Legal & Rights Bar (integrated without divider border) */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-500 dark:text-gray-400">
          <p>© 2026 CodeHub Inc. All rights reserved. Built for student developers worldwide.</p>
          <div className="flex items-center gap-6 text-xs">
            <Link to="/privacy" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </Link>
            <Link to="/terms" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">
              Terms of Service
            </Link>
            <Link to="/security" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">
              Security Standards
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
