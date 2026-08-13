import React from 'react';
import { motion } from 'motion/react';
import { FileText, CheckCircle2, AlertTriangle, Shield, Scale, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsOfService = () => {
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
          <Scale className="w-4 h-4 text-indigo-400" />
          <span>TERMS & CONDITIONS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white font-tagline">
          Terms of Service
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm font-mono">
          Last Updated: January 15, 2026 • Version 2.4
        </p>
      </div>

      {/* Main Content Body */}
      <div className="space-y-10 text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
        
        {/* Intro Banner */}
        <div className="p-6 rounded-2xl bg-gray-50 dark:bg-neutral-900/80 border border-gray-200 dark:border-neutral-800 space-y-3">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white font-tagline">
            Welcome to CodeHub
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            By creating an account or using CodeHub, you agree to these Terms of Service. Please read them carefully. CodeHub is designed to be a constructive, zero-toxic platform for student developers, hackathon teams, and open-source squads.
          </p>
        </div>

        {/* Section 1 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <h3>1. Acceptable Use & Code of Conduct</h3>
          </div>
          <p>
            To maintain a positive environment for all developers, you agree NOT to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li>Engage in harassment, toxic behavior, or offensive communication in Q&A or voice lounges.</li>
            <li>Post malicious code, viruses, automated spam bots, or illegal content.</li>
            <li>Ghost matched squadmates intentionally or abuse the Teammate Matchmaker system.</li>
            <li>Attempt to reverse-engineer, exploit, or disrupt CodeHub's infrastructure or socket servers.</li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <Shield className="w-5 h-5 text-purple-500" />
            <h3>2. User Accounts & Security</h3>
          </div>
          <p>
            You are responsible for maintaining the confidentiality of your account credentials (whether logging in via GitHub, Google OAuth, or direct email). CodeHub is not liable for unauthorized account access resulting from weak credentials or shared sessions.
          </p>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <FileText className="w-5 h-5 text-amber-500" />
            <h3>3. Intellectual Property Rights</h3>
          </div>
          <p>
            <strong>Your Code Remains Yours:</strong> You retain full ownership, copyright, and intellectual property rights to any code, repositories, or artifacts you write inside CodeHub workspaces. CodeHub retains rights to its platform software, trademarks, brand assets, and UI code.
          </p>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <AlertTriangle className="w-5 h-5 text-rose-500" />
            <h3>4. Account Suspension & Termination</h3>
          </div>
          <p>
            We reserve the right to suspend or terminate accounts that violate our Code of Conduct or exhibit abusive behavior. Suspended users forfeit earned Aura Points and match queue privileges.
          </p>
        </section>

        {/* Footer Note */}
        <div className="pt-8 border-t border-gray-200 dark:border-neutral-800 text-xs font-mono text-gray-500 flex justify-between items-center">
          <span>CodeHub Legal Agreement</span>
          <span>legal@codehub.dev</span>
        </div>

      </div>
    </div>
  );
};

export default TermsOfService;
