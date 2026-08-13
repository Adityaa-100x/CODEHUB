import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, Eye, Server, FileText, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  return (
    <div className="py-16 sm:py-24 px-6 max-w-4xl mx-auto space-y-12">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-mono font-bold text-gray-500 hover:text-black dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Home</span>
      </Link>

      {/* Hero Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black text-white dark:bg-neutral-900 dark:text-white text-xs font-mono font-bold uppercase tracking-wider shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>LEGAL & PRIVACY</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white font-tagline">
          Privacy Policy
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm font-mono">
          Last Updated: January 15, 2026 • Effective Version 2.4
        </p>
      </div>

      {/* Main Content Body */}
      <div className="space-y-10 text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
        
        {/* Intro Banner */}
        <div className="p-6 rounded-2xl bg-gray-50 dark:bg-neutral-900/80 border border-gray-200 dark:border-neutral-800 space-y-3">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white font-tagline">
            Our Commitment to Developer Privacy
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            At CodeHub, we believe developer privacy is a fundamental right. We collect only the minimum data required to match you with compatible squadmates, enable sub-15ms real-time workspace sync, and calculate your verified Aura reputation score.
          </p>
        </div>

        {/* Section 1 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <Eye className="w-5 h-5 text-indigo-500" />
            <h3>1. Information We Collect</h3>
          </div>
          <p>
            When you create a CodeHub account or link your GitHub/Google profile, we collect:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li><strong>Account Identity:</strong> Display name, email address, avatar photo, and GitHub profile handle.</li>
            <li><strong>Developer Profile & Stack:</strong> College/university affiliation, graduation year, tech stack preferences (e.g. React 19, Python, PyTorch), and project goals.</li>
            <li><strong>Workspace & Telemetry Data:</strong> Real-time editor cursor movements, socket session state, and task completion logs inside your squad workspaces.</li>
            <li><strong>Community Q&A Activity:</strong> Posted coding questions, answers, and earned Aura Points.</li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <Server className="w-5 h-5 text-emerald-500" />
            <h3>2. How We Use Your Data</h3>
          </div>
          <p>
            We use your information exclusively to provide and improve CodeHub features:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li>Calculating algorithmic affinity scores for the Teammate Matchmaker.</li>
            <li>Routing sub-15ms WebSocket events for real-time code editing and squad audio lounge streams.</li>
            <li>Preventing spam, toxic behaviors, and multi-accounting in the Q&A Community.</li>
            <li>Sending relevant squad notifications, task milestone reminders, and match requests.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <Lock className="w-5 h-5 text-purple-500" />
            <h3>3. Data Protection & Encryption</h3>
          </div>
          <p>
            All data in transit is encrypted using modern TLS 1.3 protocols. Sensitive credentials, authentication tokens, and private database keys are encrypted at rest using AES-256. Voice audio in squad lounges is streamed directly via peer-to-peer WebRTC and is never recorded or stored on our servers.
          </p>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <FileText className="w-5 h-5 text-amber-500" />
            <h3>4. Your Rights & Data Ownership</h3>
          </div>
          <p>
            You retain 100% ownership of code snippets, repositories, and project content created on CodeHub. You can at any time:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li>Export your complete user profile and project history.</li>
            <li>Toggle profile visibility and match availability settings.</li>
            <li>Request full permanent account deletion via Profile Settings or support contact.</li>
          </ul>
        </section>

        {/* Footer Note */}
        <div className="pt-8 border-t border-gray-200 dark:border-neutral-800 text-xs font-mono text-gray-500 flex justify-between items-center">
          <span>CodeHub Privacy Protection Protocol</span>
          <span>privacy@codehub.dev</span>
        </div>

      </div>
    </div>
  );
};

export default PrivacyPolicy;
