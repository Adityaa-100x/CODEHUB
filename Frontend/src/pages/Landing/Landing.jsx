import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  Zap,
  Kanban,
  MessageSquare,
  Check,
  CheckCircle2,
  Code,
  Terminal,
  ArrowRight,
  GraduationCap,
  Lock,
  Search,
  ChevronRight,
  Flame,
  Globe,
  Layers,
  BookOpen,
  ChevronDown,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

/* ─────────────────────────────────────────────
   TEXT ANIMATION EFFECTS (SPRING & BLUR REVEALS)
───────────────────────────────────────────── */

// Premium word-by-word staggered spring + blur pop-in text effect (guarantees words never break mid-word)
const HeroTextAnimation = ({ text, delayOffset = 0 }) => {
  const words = text.split(' ');
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.09, delayChildren: 0.08 + delayOffset },
    },
  };
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: { type: 'spring', damping: 14, stiffness: 120 },
    },
    hidden: {
      opacity: 0,
      y: 24,
      filter: 'blur(10px)',
      scale: 0.95,
    },
  };

  return (
    <motion.span
      className="inline-flex flex-wrap justify-center gap-x-3 sm:gap-x-4 gap-y-1"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          whileHover={{ scale: 1.03, y: -2 }}
          key={index}
          className="inline-block whitespace-nowrap transition-all duration-200 cursor-default"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

// Word-by-word Blur & Fade Reveal
const BlurTextAnimation = ({ text }) => {
  const words = text.split(' ');
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 },
    },
  };
  const child = {
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: { duration: 0.4 },
    },
    hidden: {
      opacity: 0,
      filter: 'blur(8px)',
      y: 12,
    },
  };

  return (
    <motion.span
      className="inline-block"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {words.map((word, index) => (
        <motion.span variants={child} key={index} className="inline-block mr-2 sm:mr-3">
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

/* ─────────────────────────────────────────────
   MAIN LANDING COMPONENT
───────────────────────────────────────────── */
const Landing = () => {
  const { setDemoOpen, setActiveTrack } = useAppStore();

  // State management for interactive feature container & domain filters
  const [sandboxTab, setSandboxTab] = useState('matchmaker'); // 'matchmaker' | 'workspace' | 'kanban' | 'qa'
  const [selectedDomainFilter, setSelectedDomainFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState(null);

  // Feature Matchmaker role filter state
  const [matchRole, setMatchRole] = useState('Frontend');

  const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i);

  // Domain tracks data
  const tracks = [
    {
      title: 'Web Development',
      category: 'Web Dev',
      desc: 'React, Next.js, Node.js, TypeScript & full-stack applications.',
      tags: ['React', 'Next.js', 'Node.js', 'Tailwind'],
      img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop',
      activeSquads: '142 Active Squads',
    },
    {
      title: 'AI & Machine Learning',
      category: 'AI & ML',
      desc: 'GenAI, LLMs, Computer Vision, PyTorch & Python backend.',
      tags: ['PyTorch', 'Python', 'OpenAI', 'FastAPI'],
      img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop',
      activeSquads: '98 Active Squads',
    },
    {
      title: 'Mobile Apps',
      category: 'Mobile',
      desc: 'Flutter, React Native, Swift & cross-platform mobile apps.',
      tags: ['Flutter', 'React Native', 'Firebase', 'Swift'],
      img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop',
      activeSquads: '76 Active Squads',
    },
    {
      title: 'Cybersecurity',
      category: 'Cybersecurity',
      desc: 'CTF challenges, ethical hacking, bounty hunting & security tools.',
      tags: ['Linux', 'Python', 'CTF', 'Wireshark'],
      img: 'https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=600&auto=format&fit=crop',
      activeSquads: '54 Active Squads',
    },
    {
      title: 'Open Source',
      category: 'Open Source',
      desc: 'First pull requests, GitHub contributions & public repositories.',
      tags: ['Git', 'GitHub', 'Documentation', 'PRs'],
      img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop',
      activeSquads: '110 Active Squads',
    },
    {
      title: 'IoT & Hardware',
      category: 'Hardware',
      desc: 'Arduino, ESP32, microcontrollers, robotics & sensors.',
      tags: ['C++', 'Arduino', 'ESP32', 'Raspberry Pi'],
      img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop',
      activeSquads: '38 Active Squads',
    },
  ];

  const filteredTracks = selectedDomainFilter === 'All'
    ? tracks
    : tracks.filter(t => t.category === selectedDomainFilter);

  // Sample matchmaker candidates for interactive preview
  const candidateProfiles = {
    Frontend: [
      { name: 'Asha K.', initials: 'AK', college: 'IIT Bombay', stack: ['React', 'TypeScript', 'Tailwind'], bio: 'Building a SaaS prototype. Looking for a backend developer!' },
      { name: 'Rahul S.', initials: 'RS', college: 'UCLA', stack: ['Next.js', 'Figma', 'GraphQL'], bio: 'Forming a squad for an upcoming AI hackathon.' },
    ],
    Backend: [
      { name: 'Marcus M.', initials: 'MM', college: 'MIT', stack: ['Node.js', 'PostgreSQL', 'Docker'], bio: 'Backend specialist ready to build REST APIs & databases.' },
      { name: 'Sneha P.', initials: 'SP', college: 'Stanford', stack: ['Python', 'FastAPI', 'Redis'], bio: 'ML enthusiast looking to deploy LLM endpoints.' },
    ],
    AI: [
      { name: 'David L.', initials: 'DL', college: 'UC Berkeley', stack: ['PyTorch', 'LangChain', 'Python'], bio: 'Building RAG applications. Need fullstack teammates!' },
      { name: 'Ananya R.', initials: 'AR', college: 'BITS Pilani', stack: ['TensorFlow', 'OpenCV', 'FastAPI'], bio: 'Working on Computer Vision for capstone project.' },
    ],
  };

  const newsItems = [
    {
      title: 'Why Real-Time Pair Coding Is Saving College Project Teams',
      date: 'Aug 08, 2026',
      tags: ['collaboration', 'student-devs'],
      url: 'https://dev.to',
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=300&auto=format&fit=crop',
    },
    {
      title: 'How to Build a Proof-of-Work Portfolio That Recruiters Actually Read',
      date: 'Aug 05, 2026',
      tags: ['careers', 'portfolio'],
      url: 'https://dev.to',
      img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=300&auto=format&fit=crop',
    },
    {
      title: 'Overcoming Imposter Syndrome in Your First Open Source PR',
      date: 'Aug 01, 2026',
      tags: ['open-source', 'beginners'],
      url: 'https://dev.to',
      img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=300&auto=format&fit=crop',
    },
  ];

  const faqs = [
    {
      q: 'What is CodeHub and how does it help college developers?',
      a: 'CodeHub is an all-in-one developer hub designed specifically for college students and young coders. It solves the biggest frustration in college coding: finding reliable teammates, organizing project tasks without chaos, getting friendly help when stuck, and showing off your shipped work to recruiters.',
    },
    {
      q: 'How does Teammate Matchmaking work?',
      a: 'Instead of posting random messages in Discord channels or cold-messaging on LinkedIn, CodeHub lets you filter developers by tech stack affinity (React, Python, Flutter, etc.), college/batch, and project goal (hackathons, capstone projects, or side projects). You can view their verified skills and request to form a squad.',
    },
    {
      q: 'Is CodeHub completely free?',
      a: 'Yes, 100% free! All core features — matching teammates, creating workspaces, using Kanban boards, asking Q&A, and building your proof-of-work profile — are free for students and developers worldwide.',
    },
    {
      q: 'How is the Q&A community different from Stack Overflow?',
      a: 'CodeHub Q&A is built to be zero-judgment and beginner-friendly. There are no downvotes to oblivion or aggressive closures. Questions are tagged by track, and helpful answers earn you Aura Points and reputation badges that display on your profile.',
    },
    {
      q: 'What tools does CodeHub integrate with?',
      a: 'CodeHub integrates cleanly with GitHub, VS Code, Slack, Discord, Docker, Supabase, Vercel, and Firebase so your workflow stays smooth without constant context switching.',
    },
    {
      q: 'Can I use CodeHub for my college capstone or final year project?',
      a: 'Absolutely! Many student squads use CodeHub workspaces to manage their capstone project sprints, divide tasks on Kanban, store shared resources, and document their progress.',
    },
  ];

  return (
    <div className="bg-white dark:bg-black text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300 overflow-x-hidden">

      {/* ─────────────────────────────────────────────
         HERO SECTION (ELEGANT FONT ANIMATION & SCROLL DOWN NUDGE)
      ───────────────────────────────────────────── */}
      <section className="relative pt-20 pb-12 px-6 max-w-5xl mx-auto text-center" id="heroSection">
        {/* 1. Main Headline with Enhanced Spring-Blur Font Animation */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.1] max-w-4xl mx-auto pb-2">
          <HeroTextAnimation text="Find your dev squad." delayOffset={0} />
          <br />
          <span className="text-gray-500 dark:text-gray-400 font-extrabold block mt-2">
            <HeroTextAnimation text="Build real projects together." delayOffset={0.25} />
          </span>
        </h1>

        {/* 2. FULL-WIDTH CONDENSED & TALL STRETCHED MARQUEE BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden bg-black text-white dark:bg-white dark:text-black py-2.5 sm:py-3.5 my-8 shadow-lg border-y-2 border-black dark:border-white"
        >
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
            className="flex whitespace-nowrap gap-5 text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none scale-y-[1.3] origin-center select-none py-1"
          >
            <div className="flex items-center gap-5">
              <span>STOP SOLO-QUEUING YOUR CODE</span>
              <span className="opacity-30 font-normal">/</span>
              <span>MATCH WITH IDEAL COLLEGE SQUADMATES</span>
              <span className="opacity-30 font-normal">/</span>
              <span>REAL-TIME COLLABORATIVE WORKSPACES</span>
              <span className="opacity-30 font-normal">/</span>
              <span>ZERO-JUDGMENT DEV Q&A COMMUNITY</span>
              <span className="opacity-30 font-normal">/</span>
              <span>VERIFIED PROOF-OF-WORK PORTFOLIO</span>
              <span className="opacity-30 font-normal">/</span>
            </div>

            <div className="flex items-center gap-5">
              <span>STOP SOLO-QUEUING YOUR CODE</span>
              <span className="opacity-30 font-normal">/</span>
              <span>MATCH WITH IDEAL COLLEGE SQUADMATES</span>
              <span className="opacity-30 font-normal">/</span>
              <span>REAL-TIME COLLABORATIVE WORKSPACES</span>
              <span className="opacity-30 font-normal">/</span>
              <span>ZERO-JUDGMENT DEV Q&A COMMUNITY</span>
              <span className="opacity-30 font-normal">/</span>
              <span>VERIFIED PROOF-OF-WORK PORTFOLIO</span>
              <span className="opacity-30 font-normal">/</span>
            </div>
          </motion.div>
        </motion.div>

        {/* 3. Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6"
        >
          <a
            href="/signup"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-black text-white dark:bg-white dark:text-black px-8 py-3.5 rounded-full font-bold text-sm md:text-base hover:opacity-90 active:scale-95 transition-all shadow-md text-center flex items-center justify-center gap-2"
          >
            <span>Create Free Profile</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <button
            onClick={() => setDemoOpen(true)}
            className="w-full sm:w-auto border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 px-8 py-3.5 rounded-full font-bold text-sm md:text-base hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer text-center"
          >
            Watch Demo
          </button>
        </motion.div>

        <p className="mt-4 text-xs text-gray-500 dark:text-gray-500 font-medium">
          100% Free Forever • No Credit Card • Takes 2 Minutes
        </p>

        {/* 4. Scroll Down Inducement Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 flex flex-col items-center justify-center gap-1.5 cursor-pointer text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
          onClick={() => {
            const el = document.getElementById('platformExplorer');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-[11px] font-semibold tracking-wider uppercase">Scroll to explore platform</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>

        {/* ─────────────────────────────────────────────
           CODEHUB PLATFORM FEATURE EXPLORER (CLICKABLE NAV BAR)
        ───────────────────────────────────────────── */}
        <motion.div
          id="platformExplorer"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 w-full rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl overflow-hidden text-left"
        >
          {/* Top Window Navigation Bar (Clickable Feature Switcher) */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-700" />
              <div className="w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-700" />
              <div className="w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-700" />
              <div className="flex items-center gap-1.5 ml-3 px-3 py-1 rounded-lg bg-gray-200/70 dark:bg-gray-800 text-[11px] font-mono text-gray-600 dark:text-gray-300">
                <Lock className="w-3 h-3 text-gray-400" />
                <span>codehub.app/platform-features</span>
              </div>
            </div>

            {/* Clickable Feature Navigation Tabs */}
            <div className="flex bg-gray-200/80 dark:bg-gray-800 p-1.5 rounded-2xl text-xs font-bold gap-1">
              <button
                onClick={() => setSandboxTab('matchmaker')}
                className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                  sandboxTab === 'matchmaker'
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Teammate Matchmaker</span>
              </button>

              <button
                onClick={() => setSandboxTab('workspace')}
                className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                  sandboxTab === 'workspace'
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <Zap className="w-4 h-4" />
                <span>Live Workspaces</span>
              </button>

              <button
                onClick={() => setSandboxTab('kanban')}
                className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                  sandboxTab === 'kanban'
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <Kanban className="w-4 h-4" />
                <span>Sprint Kanban</span>
              </button>

              <button
                onClick={() => setSandboxTab('qa')}
                className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                  sandboxTab === 'qa'
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Dev Q&A</span>
              </button>
            </div>
          </div>

          {/* Feature Explanation Canvas Body */}
          <div className="p-6 md:p-8 min-h-[380px] bg-gray-50/40 dark:bg-gray-950 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {/* FEATURE 1: TEAMMATE MATCHMAKER */}
              {sandboxTab === 'matchmaker' && (
                <motion.div
                  key="matchmaker"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-800">
                    <div>
                      <h4 className="font-extrabold text-lg text-gray-900 dark:text-white flex items-center gap-2">
                        <span>Teammate Matchmaker Engine</span>
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        CodeHub connects you with college coders matching your exact tech stack affinity, timezone, and project commitment.
                      </p>
                    </div>

                    {/* Role Filter Preview Selector */}
                    <div className="flex bg-gray-200 dark:bg-gray-800 p-1 rounded-xl text-xs font-bold gap-1">
                      {['Frontend', 'Backend', 'AI'].map((role) => (
                        <button
                          key={role}
                          onClick={() => setMatchRole(role)}
                          className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                            matchRole === role
                              ? 'bg-white dark:bg-gray-900 text-black dark:text-white shadow-sm'
                              : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                          }`}
                        >
                          {role} Devs
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Candidate Demo Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {candidateProfiles[matchRole].map((dev, idx) => (
                      <div
                        key={idx}
                        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-5 rounded-2xl shadow-sm hover:border-gray-400 dark:hover:border-gray-700 transition flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center font-bold text-xs text-gray-800 dark:text-gray-200">
                                {dev.initials}
                              </div>
                              <div>
                                <h5 className="font-bold text-sm text-gray-900 dark:text-white">{dev.name}</h5>
                                <span className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold">98% Stack Match</span>
                              </div>
                            </div>

                            <span className="flex items-center gap-1 text-[11px] bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-full font-semibold border border-gray-200 dark:border-gray-700">
                              <GraduationCap className="w-3.5 h-3.5 text-gray-500" />
                              <span>{dev.college}</span>
                            </span>
                          </div>

                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                            "{dev.bio}"
                          </p>

                          <div className="flex flex-wrap gap-1.5 mb-5">
                            {dev.stack.map((s, sIdx) => (
                              <span key={sIdx} className="text-[11px] bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 px-2.5 py-0.5 rounded-md font-mono font-semibold">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>

                        <a
                          href="/teammates"
                          className="w-full bg-black text-white dark:bg-white dark:text-black hover:opacity-90 transition font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm"
                        >
                          <span>Send Match Request</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* FEATURE 2: LIVE COLLABORATIVE WORKSPACES */}
              {sandboxTab === 'workspace' && (
                <motion.div
                  key="workspace"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4 font-mono text-xs"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-gray-800 font-sans">
                    <div>
                      <h4 className="font-extrabold text-base text-gray-900 dark:text-white">Real-Time Collaborative Workspaces</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        Code live together with multi-cursor sync, integrated audio lounge & terminal output logs.
                      </p>
                    </div>
                    <span className="text-xs font-mono text-gray-600 dark:text-gray-300 font-bold bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700">
                      ROOM: #capstone-ai-squad
                    </span>
                  </div>

                  <div className="bg-black text-gray-200 p-5 rounded-2xl space-y-2.5 leading-relaxed shadow-md">
                    <p><span className="text-purple-400">import</span> &#123; createRoom, syncState &#125; <span className="text-purple-400">from</span> <span className="text-gray-300">'@codehub/realtime'</span>;</p>
                    <p><span className="text-purple-400">import</span> &#123; aiCodeReview &#125; <span className="text-purple-400">from</span> <span className="text-gray-300">'@codehub/ai'</span>;</p>
                    <br />
                    <p><span className="text-blue-400 font-bold">export default function</span> <span className="text-yellow-300">SquadSession</span>() &#123;</p>
                    <p className="pl-4"><span className="text-purple-400">const</span> [squad] = useState([<span className="text-gray-300">'Asha'</span>, <span className="text-gray-300">'Marcus'</span>, <span className="text-gray-300">'You'</span>]);</p>
                    <p className="pl-4 flex items-center gap-2">
                      <span className="text-purple-400">const</span> state = syncState(<span className="text-gray-300">'LIVE_SYNC'</span>);
                      <span className="bg-gray-800 text-gray-200 border border-gray-700 text-[10px] px-2 py-0.5 rounded font-sans font-semibold">
                        Asha is editing line 14...
                      </span>
                    </p>
                    <p className="pl-4 text-gray-500">// Squad audio lounge connected 🎧</p>
                    <p>&#123;</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between text-xs text-gray-600 dark:text-gray-400 font-sans pt-2">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-gray-500" /> Multi-cursor live editing
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-gray-500" /> Integrated voice lounge
                    </span>
                  </div>
                </motion.div>
              )}

              {/* FEATURE 3: TASK KANBAN SPRINTS */}
              {sandboxTab === 'kanban' && (
                <motion.div
                  key="kanban"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-gray-800">
                    <div>
                      <h4 className="font-extrabold text-base text-gray-900 dark:text-white">Project Sprint Kanban Boards</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        Simple drag-and-drop task tracking so your student squad stays accountable and meets deadlines.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700">
                      80% Sprint Completed
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-2xl">
                      <p className="font-bold text-gray-500 mb-3 uppercase text-[10px] tracking-wider">TO DO (1)</p>
                      <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-xl border border-gray-200 dark:border-gray-700">
                        <p className="font-semibold text-gray-800 dark:text-gray-200">Setup Redis Caching</p>
                        <span className="text-[10px] text-gray-400 mt-1 block">Assigned to Marcus</span>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-2xl">
                      <p className="font-bold text-gray-700 dark:text-gray-300 mb-3 uppercase text-[10px] tracking-wider">IN PROGRESS (1)</p>
                      <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-xl border border-gray-200 dark:border-gray-700">
                        <p className="font-semibold text-gray-900 dark:text-gray-100">Build Landing Page UI</p>
                        <span className="text-[10px] text-gray-400 mt-1 block">Assigned to Asha</span>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-2xl">
                      <p className="font-bold text-gray-500 mb-3 uppercase text-[10px] tracking-wider">DONE (3)</p>
                      <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-xl border border-gray-200 dark:border-gray-700 line-through text-gray-400">
                        Database Schema Setup
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* FEATURE 4: ZERO-TOXIC DEV Q&A */}
              {sandboxTab === 'qa' && (
                <motion.div
                  key="qa"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <div className="pb-3 border-b border-gray-200 dark:border-gray-800">
                    <h4 className="font-extrabold text-base text-gray-900 dark:text-white">Zero-Toxic Developer Q&A Community</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      Ask questions without fear of toxic moderation, earn Aura Points, and build verified reputation badges.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-5 rounded-2xl shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-[11px] font-bold px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700">
                        ✓ SOLVED (+50 AURA POINTS)
                      </span>
                      <span className="text-xs text-gray-500">Asked in #web-development</span>
                    </div>

                    <h5 className="font-extrabold text-base text-gray-900 dark:text-white mb-2">
                      "How to fix React 19 hydration mismatch when using LocalStorage?"
                    </h5>

                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                      Top Answer by Marcus M. (UCLA Senior): "Wrap your state read inside a useEffect hook to ensure client-side execution after initial render..."
                    </p>

                    <div className="bg-black text-gray-200 p-3.5 rounded-xl font-mono text-xs">
                      <p><span className="text-purple-400">useEffect</span>(() =&gt; &#123;</p>
                      <p className="pl-4">setTheme(localStorage.getItem(<span className="text-gray-300">'theme'</span>));</p>
                      <p>&#125;, []);</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Status Bar */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 text-center font-medium">
              Click tabs in the navigation bar above to explore CodeHub features
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─────────────────────────────────────────────
         WHAT IS CODEHUB? DEEP-DIVE FEATURE BLOCKS
      ───────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-6xl mx-auto space-y-20" id="community">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">WHAT IS CODEHUB?</p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-gray-900 dark:text-white">
            <BlurTextAnimation text="Everything a college developer needs." />
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg mt-3">
            Designed specifically for student squads, hackathon teams, and self-taught coders.
          </p>
        </div>

        {/* Feature 1: Teammate Matchmaker */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 block mb-2">01 / MATCHMAKING</span>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white leading-tight">
              Teammate Matchmaker — Stop Solo-Queuing Your Projects.
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mt-4 leading-relaxed">
              Finding reliable team members for hackathons, capstones, or side hustles shouldn't feel like cold-messaging strangers. CodeHub matches you with coders based on tech stack affinity (React, Python, Flutter, Go), college/batch, and project commitment.
            </p>
            <ul className="mt-6 space-y-2 text-xs font-semibold text-gray-700 dark:text-gray-300">
              <li className="flex items-center gap-2">✓ Filter by stack, availability & college chapter</li>
              <li className="flex items-center gap-2">✓ Zero awkward DMs or ghosting</li>
              <li className="flex items-center gap-2">✓ Build squads for hackathons & capstone projects</li>
            </ul>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-3xl space-y-3">
            <div className="text-xs font-bold uppercase text-gray-400">Match Preview</div>
            <div className="bg-white dark:bg-gray-950 p-4 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <p className="font-bold text-sm text-gray-900 dark:text-white">Asha K. (React + Tailwind)</p>
              <p className="text-xs text-gray-500 mt-1">"Looking for a backend developer to build a GenAI SaaS MVP."</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] text-gray-600 dark:text-gray-400 font-bold">98% Match Affinity</span>
                <a href="/teammates" className="text-xs font-bold underline">Match Squad</a>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2: Real-time Workspaces */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-3xl font-mono text-xs">
            <div className="text-xs font-bold uppercase text-gray-400 font-sans mb-3">Workspace Output Stream</div>
            <div className="bg-black text-gray-300 p-4 rounded-2xl space-y-2">
              <p className="text-gray-300">&gt; Socket room #web-squad active</p>
              <p>&gt; Asha pushed commit "Updated navbar responsive layout"</p>
              <p>&gt; Marcus joined audio lounge</p>
              <p className="text-gray-400">&gt; Sub-15ms live state synchronization</p>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 block mb-2">02 / WORKSPACES</span>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white leading-tight">
              Real-Time Workspaces — Cook Code Together.
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mt-4 leading-relaxed">
              Dedicated project spaces for your squad. Multi-cursor live code editing, integrated dev audio rooms, shared env variables, and terminal logs so everyone stays synchronized without switching between five different apps.
            </p>
            <ul className="mt-6 space-y-2 text-xs font-semibold text-gray-700 dark:text-gray-300">
              <li className="flex items-center gap-2">✓ Multi-cursor live editing with instant state sync</li>
              <li className="flex items-center gap-2">✓ Integrated squad voice lounge & terminal streaming</li>
              <li className="flex items-center gap-2">✓ Zero lag collaborative environment</li>
            </ul>
          </div>
        </div>

        {/* Feature 3: Kanban & Task Management */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 block mb-2">03 / PROJECT SPRINTS</span>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white leading-tight">
              Kanban Boards — Keep Your Team Accountable.
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base mt-4 leading-relaxed">
              Simple drag-and-drop task tracking built specifically for student teams. Assign tasks, track progress, set milestones, and avoid night-before-deadline panics.
            </p>
            <ul className="mt-6 space-y-2 text-xs font-semibold text-gray-700 dark:text-gray-300">
              <li className="flex items-center gap-2">✓ Drag & drop task columns (To Do, In Progress, Done)</li>
              <li className="flex items-center gap-2">✓ Milestone countdowns & deadline notifications</li>
              <li className="flex items-center gap-2">✓ Simple enough for 2-person college squads</li>
            </ul>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-3xl space-y-3">
            <div className="text-xs font-bold uppercase text-gray-400">Sprint Health Bar</div>
            <div className="w-full bg-gray-200 dark:bg-gray-800 h-3 rounded-full overflow-hidden">
              <div className="bg-gray-800 dark:bg-gray-200 h-full w-4/5" />
            </div>
            <p className="text-xs font-bold text-right text-gray-700 dark:text-gray-300">80% Sprint Completed (4/5 Tasks Done)</p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
         DISCOVER TRACKS & DOMAINS
      ───────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-gray-950" id="projects">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">EXPLORE DOMAINS</p>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
                <BlurTextAnimation text="Pick a track, or mix them." />
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              {['All', 'Web Dev', 'AI & ML', 'Mobile', 'Cybersecurity', 'Open Source', 'Hardware'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedDomainFilter(filter)}
                  className={`px-3 py-1.5 rounded-full transition cursor-pointer ${
                    selectedDomainFilter === filter
                      ? 'bg-black text-white dark:bg-white dark:text-black'
                      : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-800 hover:border-gray-400'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTracks.map((track, idx) => (
              <motion.a
                key={idx}
                href={`/teammates?domain=${encodeURIComponent(track.title)}`}
                onClick={() => setActiveTrack(track.title)}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group block rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 hover:shadow-xl transition-all border-gray-200 dark:hover:border-gray-700"
              >
                <div className="h-40 rounded-2xl overflow-hidden mb-4 bg-gray-100 dark:bg-gray-800">
                  <img src={track.img} alt={track.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:underline">{track.title}</h3>
                  <span className="text-[11px] font-bold text-gray-400">{track.activeSquads}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{track.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {track.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2.5 py-0.5 rounded-full font-mono font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
         HOW CODEHUB WORKS (3-STEP TIMELINE)
      ───────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">SIMPLE WORKFLOW</p>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
            <BlurTextAnimation text="From idea to shipped MVP in 3 steps." />
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-8 rounded-3xl">
            <div className="w-10 h-10 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-bold text-sm mb-6">
              1
            </div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">Create Your Profile</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              List your tech stack (React, Python, Flutter), your college chapter, and what you want to build next.
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-8 rounded-3xl">
            <div className="w-10 h-10 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-bold text-sm mb-6">
              2
            </div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">Match or Join a Squad</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Find developers with complementary skills or start your own public project space to recruit teammates.
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-8 rounded-3xl">
            <div className="w-10 h-10 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-bold text-sm mb-6">
              3
            </div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">Build, Ship & Flex</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Code live in real-time workspaces, complete Kanban sprints, collect Aura Points, and publish your live app.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
         INTEGRATIONS & DEV TOOLS
      ───────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-gray-50 dark:bg-gray-950 border-y border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">INTEGRATIONS</p>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white mb-8">
            Works with the tools you already use.
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {['GitHub', 'VS Code', 'Slack', 'Discord', 'Docker', 'Supabase', 'Vercel', 'Firebase'].map((tool, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-3.5 rounded-2xl font-bold text-xs text-gray-800 dark:text-gray-200 shadow-sm">
                {tool}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
         TECH NEWS & PULSE
      ───────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-4xl mx-auto" id="news">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">STAY INFORMED</p>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-900 dark:text-white">Tech & Code News</h2>
          </div>
          <a href="/news" className="text-xs font-bold underline">View All →</a>
        </div>

        <div className="space-y-4">
          {newsItems.map((item, idx) => (
            <a
              key={idx}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-5 p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-md transition block"
            >
              <img src={item.img} alt={item.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm sm:text-base text-gray-900 dark:text-white truncate">{item.title}</h3>
                <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                  <span>{item.date}</span>
                  <span>•</span>
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-[10px] font-semibold text-gray-600 dark:text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────
         FAQ ACCORDION & CTA BANNER
      ───────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-6xl mx-auto" id="questions">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* FAQ */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">FAQ</p>
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-6">Frequently Asked Questions</h2>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => toggleFaq(idx)}
                    className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden cursor-pointer hover:border-gray-400 transition"
                  >
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 font-bold text-sm text-gray-900 dark:text-white">
                      <span>{faq.q}</span>
                      <span className="text-lg font-bold ml-2">{isOpen ? '−' : '+'}</span>
                    </div>
                    {isOpen && (
                      <div className="p-4 bg-white dark:bg-gray-950 text-xs text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-200 dark:border-gray-800">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Card */}
          <div className="flex flex-col justify-center">
            <div className="rounded-3xl border border-gray-200 dark:border-gray-800 p-8 shadow-xl bg-white dark:bg-gray-900 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400 block mb-3">READY TO BUILD?</span>
              <h3 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white leading-snug">
                Spin up your first squad project workspace today.
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-3 leading-relaxed">
                Invite friends or get matched with complementary developers. Zero setup fee, 100% free forever.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black text-white dark:bg-white dark:text-black px-7 py-3 rounded-full font-bold text-sm text-center hover:opacity-90 transition shadow-md"
                >
                  Create Workspace
                </a>
                <a
                  href="/tasks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 px-7 py-3 rounded-full font-bold text-sm text-center hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  Browse Projects
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
