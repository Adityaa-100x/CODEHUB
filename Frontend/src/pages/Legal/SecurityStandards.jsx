import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Cpu, Key, Radio, Zap, ArrowLeft, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const SecurityStandards = () => {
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
          <span>CYBERSECURITY & TELEMETRY</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white font-tagline">
          Security Standards
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm font-mono">
          Last Audited: January 2026 • CodeHub Infrastructure Grade A+
        </p>
      </div>

      {/* Security Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gray-50 dark:bg-neutral-900/80 p-5 rounded-2xl border border-gray-200 dark:border-neutral-800 space-y-1">
          <span className="text-xs font-mono text-gray-400 uppercase font-bold block">Encryption</span>
          <span className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white font-mono">AES-256 / TLS 1.3</span>
        </div>
        <div className="bg-gray-50 dark:bg-neutral-900/80 p-5 rounded-2xl border border-gray-200 dark:border-neutral-800 space-y-1">
          <span className="text-xs font-mono text-gray-400 uppercase font-bold block">Authentication</span>
          <span className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white font-mono">OAuth 2.0 & JWT</span>
        </div>
        <div className="bg-gray-50 dark:bg-neutral-900/80 p-5 rounded-2xl border border-gray-200 dark:border-neutral-800 space-y-1">
          <span className="text-xs font-mono text-gray-400 uppercase font-bold block">Socket Protocol</span>
          <span className="text-xl sm:text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">WSS Encrypted</span>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="space-y-10 text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
        
        {/* Section 1 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <Lock className="w-5 h-5 text-indigo-500" />
            <h3>1. Cryptographic Standards & Data Encryption</h3>
          </div>
          <p>
            All network traffic to and from CodeHub servers is enforced over HTTPS with TLS 1.3 encryption. Data stored in our database clusters is encrypted at rest using AES-256 bit keys with automated key rotation.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <Radio className="w-5 h-5 text-emerald-500" />
            <h3>2. WebSocket & Real-Time Workspace Security</h3>
          </div>
          <p>
            Collaborative code editor sessions and audio lounge connections utilize authenticated WSS (WebSocket Secure) channels:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li>Session tokens are validated on every handshake and re-verified periodically.</li>
            <li>Socket events are strictly scoped to verified squad members inside room instances.</li>
            <li>Rate limiting is enforced at the network edge to prevent DDoS and socket flooding attacks.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <Key className="w-5 h-5 text-purple-500" />
            <h3>3. OAuth & Identity Verification</h3>
          </div>
          <p>
            CodeHub never stores raw passwords when you sign up using GitHub or Google OAuth 2.0. Passwords for direct account registrations are hashed using bcrypt with custom salt rounds to guarantee user safety.
          </p>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-extrabold text-xl font-tagline">
            <Cpu className="w-5 h-5 text-amber-500" />
            <h3>4. Responsible Disclosure & Security Contacts</h3>
          </div>
          <p>
            We welcome vulnerability reports from security researchers and developers. If you discover a security vulnerability on CodeHub, please report it to our security engineering team at <code className="bg-gray-100 dark:bg-neutral-900 px-2 py-0.5 rounded font-mono text-xs text-gray-900 dark:text-white">security@codehub.dev</code>.
          </p>
        </section>

        {/* Footer Note */}
        <div className="pt-8 border-t border-gray-200 dark:border-neutral-800 text-xs font-mono text-gray-500 flex justify-between items-center">
          <span>CodeHub Infrastructure Security Protocol</span>
          <span>security@codehub.dev</span>
        </div>

      </div>
    </div>
  );
};

export default SecurityStandards;
