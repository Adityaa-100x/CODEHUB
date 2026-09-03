import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  Zap,
  Kanban,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  GraduationCap,
  Lock,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  UserPlus,
  Rocket,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

/* ─────────────────────────────────────────────
   TEXT ANIMATION EFFECTS (SPRING & BLUR REVEALS)
───────────────────────────────────────────── */

// Premium word-by-word staggered spring + blur pop-in text effect
const HeroTextAnimation = ({ text, delayOffset = 0 }) => {
  if (!text) return null;
  const words = text.split(' ');
  const container = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.09, delayChildren: delayOffset },
    },
  };
  const child = {
    hidden: {
      opacity: 0,
      y: 28,
      filter: 'blur(10px)',
      scale: 0.88,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: { type: 'spring', damping: 16, stiffness: 130 },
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
          whileHover={{ scale: 1.05, y: -3 }}
          key={index}
          className="inline-block whitespace-nowrap cursor-default"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

// Word-by-word Scroll Text Generation Animation (smoothly generates text as user scrolls down into view)
const BlurTextAnimation = ({ text, delay = 0, speed = 0.05, className = "" }) => {
  if (!text) return null;
  const words = text.split(' ');
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: speed,
        delayChildren: delay,
      },
    },
  };
  const child = {
    hidden: {
      opacity: 0,
      filter: 'blur(12px)',
      y: 16,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      filter: 'none',
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1.0],
      },
    },
  };

  return (
    <motion.span
      className={`inline-flex flex-wrap justify-center gap-x-[0.25em] gap-y-1 ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      {words.map((word, index) => (
        <motion.span variants={child} key={index} className="inline-block whitespace-nowrap">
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
      desc: 'React 19, Next.js 15, Node.js, TypeScript & full-stack web applications.',
      tags: ['React 19', 'Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS'],
      img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
      activeSquads: '142 Active Squads',
      badge: 'POPULAR TRACK',
    },
    {
      title: 'AI & Machine Learning',
      category: 'AI & ML',
      desc: 'GenAI SaaS MVPs, LLM RAG pipelines, PyTorch, LangChain & Python backends.',
      tags: ['PyTorch', 'Python', 'LangChain', 'OpenAI', 'FastAPI'],
      img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop',
      activeSquads: '118 Active Squads',
      badge: 'TRENDING',
    },
    {
      title: 'Mobile App Development',
      category: 'Mobile',
      desc: 'Flutter 3, React Native, Kotlin & cross-platform iOS/Android production apps.',
      tags: ['Flutter 3', 'React Native', 'Kotlin', 'Swift', 'Firebase'],
      img: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=800&auto=format&fit=crop',
      activeSquads: '86 Active Squads',
      badge: 'HIGH DEMAND',
    },
    {
      title: 'Cloud, DevOps & SRE',
      category: 'Cloud & DevOps',
      desc: 'Container orchestration, Terraform IaC, AWS cloud infrastructure & CI/CD pipelines.',
      tags: ['Kubernetes', 'Docker', 'AWS', 'Terraform', 'CI/CD'],
      img: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=800&auto=format&fit=crop',
      activeSquads: '72 Active Squads',
      badge: 'CLOUD NATIVE',
    },
    {
      title: 'Systems & Low-Level Dev',
      category: 'Systems & Low-Level',
      desc: 'High-performance computing, memory safety, compilers & WebAssembly with Rust and Go.',
      tags: ['Rust', 'Go', 'C++', 'WebAssembly', 'gRPC'],
      img: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800&auto=format&fit=crop',
      activeSquads: '64 Active Squads',
      badge: 'PERFORMANCE',
    },
    {
      title: 'Cybersecurity & CTF',
      category: 'Cybersecurity',
      desc: 'Ethical hacking, binary exploitation, network defense & bounty hunting squads.',
      tags: ['Linux', 'Python', 'Wireshark', 'Metasploit', 'CTF'],
      img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop',
      activeSquads: '58 Active Squads',
      badge: 'ACTIVE GUILD',
    },
    {
      title: 'Data Engineering & Big Data',
      category: 'Data Eng',
      desc: 'Scalable data lakes, stream processing, Apache Spark, Snowflake & modern analytics.',
      tags: ['Apache Spark', 'Kafka', 'PostgreSQL', 'dbt', 'SQL'],
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
      activeSquads: '49 Active Squads',
      badge: 'ENTERPRISE',
    },
    {
      title: 'Game Development & 3D Web',
      category: 'Game Dev',
      desc: 'Real-time 3D environments, physics engines, shaders & browser games with Three.js.',
      tags: ['Three.js', 'Unity', 'Unreal Engine 5', 'C#', 'WebGPU'],
      img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
      activeSquads: '45 Active Squads',
      badge: 'CREATIVE TECH',
    },
    {
      title: 'Open Source Tooling',
      category: 'Open Source',
      desc: 'Public repo contributions, developer tools, CLI utilities & global open ecosystems.',
      tags: ['Git', 'GitHub Actions', 'Rust', 'Documentation', 'CLI'],
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop',
      activeSquads: '124 Active Squads',
      badge: 'COMMUNITY CORE',
    },
    {
      title: 'IoT & Hardware Systems',
      category: 'Hardware',
      desc: 'Arduino, ESP32, microcontrollers, embedded C++, sensors & robotics projects.',
      tags: ['C++', 'Arduino', 'ESP32', 'Raspberry Pi', 'ROS 2'],
      img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
      activeSquads: '41 Active Squads',
      badge: 'HARDWARE LAB',
    },
  ];

  const filteredTracks = selectedDomainFilter === 'All'
    ? tracks
    : tracks.filter(t => t.category === selectedDomainFilter);

  // Rich Candidate Demo Profiles across 6 popular student roles
  const candidateProfiles = {
    Frontend: [
      { name: 'Asha K.', initials: 'AK', college: 'IIT Bombay', matchRate: '98%', stack: ['React 19', 'Next.js', 'Tailwind CSS', 'TypeScript'], bio: 'Building responsive UI component libraries & design systems. Looking for a backend teammate to integrate REST APIs!' },
      { name: 'Rahul S.', initials: 'RS', college: 'UCLA', matchRate: '96%', stack: ['Vue 3', 'Figma', 'TypeScript', 'CSS Modules'], bio: 'Crafting pixel-perfect web interfaces & micro-interactions for an upcoming college AI hackathon MVP.' },
    ],
    Backend: [
      { name: 'Marcus M.', initials: 'MM', college: 'MIT', matchRate: '99%', stack: ['Node.js', 'Go', 'PostgreSQL', 'Docker'], bio: 'Architecting high-performance backend microservices, SQL databases & JWT auth middleware. Ready to pair up!' },
      { name: 'Sneha P.', initials: 'SP', college: 'Stanford', matchRate: '95%', stack: ['Python', 'FastAPI', 'Redis', 'Celery'], bio: 'Deploying high-throughput Redis caching, database workers & asynchronous API endpoints for squad projects.' },
    ],
    Fullstack: [
      { name: 'Liam C.', initials: 'LC', college: 'Waterloo', matchRate: '97%', stack: ['Next.js 15', 'TypeScript', 'Supabase', 'Prisma'], bio: 'Full-stack builder shipping SaaS MVPs from database schema to responsive frontends. Ready for sprints!' },
      { name: 'Zoya N.', initials: 'ZN', college: 'IIT Delhi', matchRate: '96%', stack: ['React', 'Node.js', 'MongoDB', 'GraphQL'], bio: 'Passionate about clean architecture, end-to-end type safety and collaborative sprint planning.' },
    ],
    AI: [
      { name: 'David L.', initials: 'DL', college: 'UC Berkeley', matchRate: '97%', stack: ['PyTorch', 'LangChain', 'OpenAI', 'HuggingFace'], bio: 'Building RAG vector search pipelines & LLM fine-tuning scripts. Looking for fullstack teammates to ship!' },
      { name: 'Ananya R.', initials: 'AR', college: 'BITS Pilani', matchRate: '94%', stack: ['TensorFlow', 'OpenCV', 'FastAPI', 'PyTorch'], bio: 'Training real-time computer vision models & deploying low-latency inference APIs for capstone project.' },
    ],
    Mobile: [
      { name: 'Kavya M.', initials: 'KM', college: 'NUS Singapore', matchRate: '96%', stack: ['Flutter 3', 'Dart', 'Firebase', 'Riverpod'], bio: 'Creating silky smooth cross-platform iOS/Android mobile apps with offline persistence.' },
      { name: 'Ethan W.', initials: 'EW', college: 'Georgia Tech', matchRate: '95%', stack: ['React Native', 'Expo', 'TypeScript', 'Tailwind'], bio: 'Specialized in mobile animations, push notification pipelines & seamless mobile UX.' },
    ],
    DevOps: [
      { name: 'Rohan T.', initials: 'RT', college: 'Carnegie Mellon', matchRate: '98%', stack: ['Kubernetes', 'Docker', 'Terraform', 'AWS'], bio: 'Automating multi-stage CI/CD pipelines, container monitoring & cloud security configurations.' },
      { name: 'Elena V.', initials: 'EV', college: 'ETH Zurich', matchRate: '95%', stack: ['Linux', 'Bash', 'GitHub Actions', 'Prometheus'], bio: 'Focusing on reliable microservice infrastructure, automated testing and zero-downtime deploys.' },
    ],
  };

  const newsItems = [
    {
      title: 'Why Real-Time Pair Coding Is Saving College Project Teams',
      date: 'Aug 08, 2026',
      readTime: '4 min read',
      tags: ['Collaboration', 'Student Devs'],
      url: '/news',
      img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'How to Build a Proof-of-Work Portfolio That Recruiters Actually Read',
      date: 'Aug 05, 2026',
      readTime: '6 min read',
      tags: ['Careers', 'Portfolio'],
      url: '/news',
      img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Overcoming Imposter Syndrome in Your First Open Source PR',
      date: 'Aug 01, 2026',
      readTime: '5 min read',
      tags: ['Open Source', 'Beginners'],
      url: '/news',
      img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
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
    <div className="bg-transparent text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300 overflow-x-hidden relative">

      {/* ─────────────────────────────────────────────
         HERO SECTION (EXPANDED SCREEN FILLING LAYOUT, CONSTANT MODAL HEIGHT, BACKGROUND PATTERN)
      ───────────────────────────────────────────── */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 max-w-6xl lg:max-w-7xl mx-auto text-center" id="heroSection">
        {/* Subtle Background Grid Dots */}
        <div className="absolute inset-0 -z-10 pointer-events-none opacity-40 dark:opacity-25 bg-[radial-gradient(#d1d5db_1px,transparent_1px)] dark:bg-[radial-gradient(#374151_1px,transparent_1px)] [background-size:24px_24px]" />

        {/* Floating ambient orbs */}
        <motion.div
          className="absolute -z-10 top-10 left-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-gray-200/60 to-transparent dark:from-gray-700/30 blur-3xl pointer-events-none"
          animate={{ scale: [1, 1.18, 1], opacity: [0.4, 0.7, 0.4], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -z-10 top-24 right-1/4 w-56 h-56 rounded-full bg-gradient-to-bl from-gray-300/50 to-transparent dark:from-gray-600/20 blur-3xl pointer-events-none"
          animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.55, 0.3], x: [0, -15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />

        {/* 1. Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.1] max-w-5xl mx-auto pb-2">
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
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, type: 'spring', stiffness: 120, damping: 18 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6"
        >
          <motion.a
            href="/signup"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-black text-white dark:bg-white dark:text-black px-8 py-3.5 rounded-full font-bold text-sm md:text-base shadow-md text-center flex items-center justify-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(0,0,0,0.18)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <span>Create Free Profile</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.span>
          </motion.a>

          <motion.button
            onClick={() => setDemoOpen(true)}
            className="w-full sm:w-auto border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 px-8 py-3.5 rounded-full font-bold text-sm md:text-base hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer text-center"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            Watch Demo
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-4 text-xs text-gray-500 dark:text-gray-500 font-medium"
        >
          100% Free Forever • No Credit Card • Takes 2 Minutes
        </motion.p>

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
           CODEHUB PLATFORM FEATURE EXPLORER (FIXED MODAL HEIGHT FOR ALL TABS, WIDE SCREEN FILLING CONTAINER)
        ───────────────────────────────────────────── */}
        <div className="relative mt-8">
          {/* Subtle Ambient Flanking Highlights to eliminate void side gaps */}
          <div className="hidden lg:flex justify-between items-center text-xs sm:text-sm font-tagline text-gray-400 dark:text-gray-400 mb-3 px-2">
            <span className="flex items-center gap-1.5 font-extrabold">
              <Sparkles className="w-3.5 h-3.5 text-gray-400" />
              FEATURE PLAYGROUND
            </span>
            <span className="flex items-center gap-1.5 font-extrabold">
              <ShieldCheck className="w-3.5 h-3.5 text-gray-400" />
              VERIFIED STUDENT WORKSPACES
            </span>
          </div>

          <motion.div
            id="platformExplorer"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="w-full rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-black shadow-2xl overflow-hidden text-left"
          >
            {/* Top Window Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
              {/* Top Left: Mac Window Control Buttons */}
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] border border-[#E0443E] shadow-xs" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] border border-[#DEA123] shadow-xs" />
                <div className="w-3.5 h-3.5 rounded-full bg-[#27C93F] border border-[#1AAB29] shadow-xs" />

                <div className="flex items-center gap-1.5 ml-4 px-3 py-1 rounded-xl bg-white dark:bg-black text-[11px] font-mono text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-800">
                  <Lock className="w-3 h-3 text-gray-400" />
                  <span>codehub.app/platform-features</span>
                </div>
              </div>

              {/* Top Right: Clickable Feature Navigation Tabs */}
              <div className="flex bg-gray-100 dark:bg-gray-800/90 p-1.5 rounded-2xl text-xs font-bold gap-1 border border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => setSandboxTab('matchmaker')}
                  className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${sandboxTab === 'matchmaker'
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                    }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Teammate Matchmaker</span>
                </button>

                <button
                  onClick={() => setSandboxTab('workspace')}
                  className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${sandboxTab === 'workspace'
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                    }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>Live Workspaces</span>
                </button>

                <button
                  onClick={() => setSandboxTab('kanban')}
                  className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${sandboxTab === 'kanban'
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                    }`}
                >
                  <Kanban className="w-4 h-4" />
                  <span>Sprint Kanban</span>
                </button>

                <button
                  onClick={() => setSandboxTab('qa')}
                  className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${sandboxTab === 'qa'
                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                    }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Dev Q&A</span>
                </button>
              </div>
            </div>

            {/* Canvas Body: CONSTANT IDENTICAL MODAL HEIGHT FOR ALL FEATURES (h-[440px] sm:h-[420px]) */}
            <div className="p-6 md:p-8 h-[440px] sm:h-[420px] bg-white dark:bg-black flex flex-col justify-between overflow-hidden">
              <AnimatePresence mode="wait">
                {/* FEATURE 1: TEAMMATE MATCHMAKER */}
                {sandboxTab === 'matchmaker' && (
                  <motion.div
                    key="matchmaker"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="h-full flex flex-col justify-between"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-800">
                      <div>
                        <h4 className="font-extrabold text-xl text-gray-900 dark:text-white flex items-center gap-2">
                          <span>Teammate Matchmaker Engine</span>
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          CodeHub connects you with college coders matching your exact tech stack affinity, timezone, and project commitment.
                        </p>
                      </div>

                      {/* Interactive Role Filter Buttons (Frontend / Backend / Fullstack / AI / Mobile / DevOps) */}
                      <div className="flex flex-wrap bg-gray-100 dark:bg-gray-900 p-1 rounded-xl text-xs font-bold gap-1 border border-gray-200 dark:border-gray-800">
                        {['Frontend', 'Backend', 'Fullstack', 'AI', 'Mobile', 'DevOps'].map((role) => (
                          <button
                            key={role}
                            onClick={() => setMatchRole(role)}
                            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${matchRole === role
                              ? 'bg-black text-white dark:bg-white dark:text-black shadow-xs'
                              : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'
                              }`}
                          >
                            <span>{role}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Unclickable Visual Fake Candidate Cards (Controlled purely by Frontend/Backend/AI buttons) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pointer-events-none select-none my-auto">
                      {candidateProfiles[matchRole].map((dev, idx) => (
                        <div
                          key={idx}
                          className="bg-black text-white dark:bg-black dark:text-white border border-gray-800 dark:border-gray-800 p-4 rounded-2xl shadow-xs flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-neutral-900 border border-gray-700 flex items-center justify-center font-bold text-xs text-white">
                                  {dev.initials}
                                </div>
                                <div>
                                  <h5 className="font-bold text-sm text-white">{dev.name}</h5>
                                  <span className="text-[11px] text-gray-400 font-semibold">{dev.matchRate} Stack Match</span>
                                </div>
                              </div>

                              <span className="flex items-center gap-1 text-[11px] bg-neutral-900 text-gray-200 px-2.5 py-1 rounded-full font-semibold border border-gray-800">
                                <GraduationCap className="w-3.5 h-3.5 text-gray-400" />
                                <span>{dev.college}</span>
                              </span>
                            </div>

                            <p className="text-xs text-gray-400 mb-3 leading-relaxed italic">
                              "{dev.bio}"
                            </p>

                            <div className="flex flex-wrap gap-1.5 mb-3">
                              {dev.stack.map((s, sIdx) => (
                                <span key={sIdx} className="text-[10px] bg-neutral-900 text-gray-200 border border-gray-800 px-2 py-0.5 rounded-md font-mono font-semibold">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Unclickable Visual Badge Button */}
                          <div className="w-full bg-white text-black font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 opacity-95 cursor-default">
                            <span>Send Match Request</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Status Bar */}
                    <div className="pt-3 border-t border-gray-200 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 text-center font-medium">
                      Click Frontend / Backend / AI buttons above to preview domain-specific teammate matches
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
                    className="h-full flex flex-col justify-between font-mono text-xs select-none pointer-events-none"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-gray-800 font-sans">
                      <div>
                        <h4 className="font-extrabold text-xl text-gray-900 dark:text-white">Real-Time Collaborative Workspaces</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          Code live together with multi-cursor sync, integrated audio lounge & terminal output logs.
                        </p>
                      </div>
                      <span className="text-xs font-mono text-gray-800 dark:text-gray-200 font-bold bg-gray-50 dark:bg-gray-900 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-800">
                        ROOM: #capstone-ai-squad
                      </span>
                    </div>

                    <div className="bg-black text-gray-200 p-5 rounded-2xl space-y-2.5 leading-relaxed shadow-md border border-gray-800 my-auto">
                      <p><span className="text-purple-400">import</span> &#123; createRoom, syncState &#125; <span className="text-purple-400">from</span> <span className="text-gray-300">'@codehub/realtime'</span>;</p>
                      <p><span className="text-purple-400">import</span> &#123; aiCodeReview &#125; <span className="text-purple-400">from</span> <span className="text-gray-300">'@codehub/ai'</span>;</p>
                      <br />
                      <p><span className="text-emerald-400 dark:text-emerald-300 font-bold">export default function</span> <span className="text-yellow-300">SquadSession</span>() &#123;</p>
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

                    <div className="pt-3 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between text-xs text-gray-600 dark:text-gray-400 font-sans">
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
                    className="h-full flex flex-col justify-between select-none pointer-events-none"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-gray-800">
                      <div>
                        <h4 className="font-extrabold text-xl text-gray-900 dark:text-white">Project Sprint Kanban Boards</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          Simple drag-and-drop task tracking so your student squad stays accountable and meets deadlines.
                        </p>
                      </div>
                      <span className="text-xs font-bold text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-900 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-800">
                        80% Sprint Completed
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs my-auto">
                      <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-2xl">
                        <p className="font-bold text-gray-500 mb-3 uppercase text-[10px] tracking-wider">TO DO (1)</p>
                        <div className="bg-white dark:bg-black p-3 rounded-xl border border-gray-200 dark:border-gray-800">
                          <p className="font-semibold text-gray-900 dark:text-gray-100">Setup Redis Caching</p>
                          <span className="text-[10px] text-gray-400 mt-1 block">Assigned to Marcus</span>
                        </div>
                      </div>

                      <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-2xl">
                        <p className="font-bold text-gray-700 dark:text-gray-300 mb-3 uppercase text-[10px] tracking-wider">IN PROGRESS (1)</p>
                        <div className="bg-white dark:bg-black p-3 rounded-xl border border-gray-200 dark:border-gray-800">
                          <p className="font-semibold text-gray-900 dark:text-gray-100">Build Landing Page UI</p>
                          <span className="text-[10px] text-gray-400 mt-1 block">Assigned to Asha</span>
                        </div>
                      </div>

                      <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 rounded-2xl">
                        <p className="font-bold text-gray-500 mb-3 uppercase text-[10px] tracking-wider">DONE (3)</p>
                        <div className="bg-white dark:bg-black p-3 rounded-xl border border-gray-200 dark:border-gray-800 line-through text-gray-400">
                          Database Schema Setup
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-200 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 text-center font-medium">
                      Visual preview of project sprint task board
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
                    className="h-full flex flex-col justify-between select-none pointer-events-none"
                  >
                    <div className="pb-3 border-b border-gray-200 dark:border-gray-800">
                      <h4 className="font-extrabold text-xl text-gray-900 dark:text-white">Zero-Toxic Developer Q&A Community</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        Ask questions without fear of toxic moderation, earn Aura Points, and build verified reputation badges.
                      </p>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-5 rounded-2xl shadow-xs my-auto">
                      <div className="flex items-center justify-between mb-3">
                        <span className="bg-white dark:bg-black text-gray-800 dark:text-gray-200 text-[11px] font-bold px-3 py-1 rounded-full border border-gray-200 dark:border-gray-800">
                          ✓ SOLVED (+50 AURA POINTS)
                        </span>
                        <span className="text-xs text-gray-500">Asked in #web-development</span>
                      </div>

                      <h5 className="font-extrabold text-base text-gray-900 dark:text-white mb-2">
                        "How to fix React 19 hydration mismatch when using LocalStorage?"
                      </h5>

                      <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                        Top Answer by Marcus M. (UCLA Senior): "Wrap your state read inside a useEffect hook..."
                      </p>

                      <div className="bg-black text-gray-200 p-3 rounded-xl font-mono text-xs border border-gray-800">
                        <p><span className="text-purple-400">useEffect</span>(() =&gt; &#123; setTheme(localStorage.getItem(<span className="text-gray-300">'theme'</span>)); &#125;, []);</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-200 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 text-center font-medium">
                      Visual preview of zero-judgment developer Q&A post
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
         WHAT IS CODEHUB? DEEP-DIVE FEATURE BLOCKS
      ───────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-6xl mx-auto space-y-24" id="community">
        <div className="text-center max-w-4xl mx-auto">
          <p className="font-tagline text-sm sm:text-base font-extrabold uppercase text-gray-400 dark:text-gray-400 mb-3 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-gray-400" />
            <span>THE CODEHUB ECOSYSTEM</span>
            <Sparkles className="w-4 h-4 text-gray-400" />
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.15]">
            <BlurTextAnimation text="Stop coding alone." />
            <span className="text-gray-600 dark:text-gray-300 font-extrabold block mt-2">
              <BlurTextAnimation text="Match squadmates, collaborate & ship real projects." delay={0.2} />
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg mt-4 max-w-2xl mx-auto font-medium">
            <BlurTextAnimation text="Designed specifically for student developers, hackathon teams, capstone squads, and self-taught builders." delay={0.4} speed={0.03} />
          </p>
        </div>

        {/* Feature 1: Teammate Matchmaker */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <span className="font-tagline text-sm sm:text-base font-extrabold uppercase text-gray-400 dark:text-gray-400 block mb-2">
              01 / MATCHMAKING
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight font-tagline tracking-tight mb-4">
              <BlurTextAnimation text="Teammate Matchmaker — Stop Solo-Queuing Your Projects." delay={0.1} />
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
              <BlurTextAnimation text="Finding reliable team members for hackathons, capstones, or side hustles shouldn't feel like cold-messaging strangers. CodeHub matches you with coders based on tech stack affinity (React, Python, Flutter, Go), college/batch, and project commitment." delay={0.25} speed={0.02} />
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Filter by stack, availability & college chapter',
                'Zero awkward DMs or ghosting',
                'Build squads for hackathons & capstone projects'
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200"
                >
                  <span className="w-5 h-5 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-extrabold text-[11px] shrink-0 shadow-xs">✓</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-3xl space-y-3 pointer-events-none select-none shadow-sm"
          >
            <div className="text-xs font-bold uppercase text-gray-400 font-tagline">Match Preview</div>
            <div className="bg-white dark:bg-gray-950 p-5 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <p className="font-bold text-sm sm:text-base text-gray-900 dark:text-white">Asha K. (React + Tailwind)</p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1.5 italic">"Looking for a backend developer to build a GenAI SaaS MVP."</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-gray-600 dark:text-gray-400 font-extrabold font-mono">98% Match Affinity</span>
                <span className="text-xs font-bold bg-black text-white dark:bg-white dark:text-black px-3 py-1 rounded-lg">Match Squad</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Feature 2: Real-time Workspaces */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="order-2 md:order-1 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-3xl font-mono text-xs pointer-events-none select-none shadow-sm"
          >
            <div className="text-xs font-bold uppercase text-gray-400 font-tagline mb-3">Workspace Output Stream</div>
            <div className="bg-black text-gray-300 p-5 rounded-2xl space-y-2.5 shadow-inner">
              <p className="text-gray-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>&gt; Socket room #web-squad active</span>
              </p>
              <p>&gt; Asha pushed commit "Updated navbar responsive layout"</p>
              <p>&gt; Marcus joined audio lounge</p>
              <p className="text-gray-400">&gt; Sub-15ms live state synchronization</p>
            </div>
          </motion.div>

          <div className="order-1 md:order-2">
            <span className="font-tagline text-sm sm:text-base font-extrabold uppercase text-gray-400 dark:text-gray-400 block mb-2">
              02 / WORKSPACES
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight font-tagline tracking-tight mb-4">
              <BlurTextAnimation text="Real-Time Workspaces — Cook Code Together." delay={0.1} />
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
              <BlurTextAnimation text="Dedicated project spaces for your squad. Multi-cursor live code editing, integrated dev audio rooms, shared env variables, and terminal logs so everyone stays synchronized without switching between five different apps." delay={0.25} speed={0.02} />
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Multi-cursor live editing with instant state sync',
                'Integrated squad voice lounge & terminal streaming',
                'Zero lag collaborative environment'
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200"
                >
                  <span className="w-5 h-5 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-extrabold text-[11px] shrink-0 shadow-xs">✓</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Feature 3: Kanban & Task Management */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <span className="font-tagline text-sm sm:text-base font-extrabold uppercase text-gray-400 dark:text-gray-400 block mb-2">
              03 / PROJECT SPRINTS
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight font-tagline tracking-tight mb-4">
              <BlurTextAnimation text="Kanban Boards — Keep Your Team Accountable." delay={0.1} />
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
              <BlurTextAnimation text="Simple drag-and-drop task tracking built specifically for student teams. Assign tasks, track progress, set milestones, and avoid night-before-deadline panics." delay={0.25} speed={0.02} />
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Drag & drop task columns (To Do, In Progress, Done)',
                'Milestone countdowns & deadline notifications',
                'Simple enough for 2-person college squads'
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200"
                >
                  <span className="w-5 h-5 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-extrabold text-[11px] shrink-0 shadow-xs">✓</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-3xl space-y-4 pointer-events-none select-none shadow-sm"
          >
            <div className="text-xs font-bold uppercase text-gray-400 font-tagline">Sprint Health Bar</div>
            <div className="w-full bg-gray-200 dark:bg-gray-800 h-3 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '80%' }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="bg-black dark:bg-white h-full"
              />
            </div>
            <p className="text-xs font-mono font-bold text-right text-gray-700 dark:text-gray-300">80% Sprint Completed (4/5 Tasks Done)</p>
          </motion.div>
        </motion.div>
      </section>

      {/* ─────────────────────────────────────────────
         DISCOVER TRACKS & DOMAINS
      ───────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-transparent" id="projects">
        <div className="max-w-6xl mx-auto">
          {/* Heading on top, pills beneath heading, tiles below pills */}
          <div className="flex flex-col gap-6 mb-12">
            <div>
              <p className="font-tagline text-xs sm:text-sm font-extrabold uppercase tracking-wider text-gray-400 dark:text-gray-400 mb-2">
                EXPLORE DOMAINS
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
                Pick your tech domain.
                <span className="text-gray-500 dark:text-gray-400 font-extrabold block mt-1 text-xl sm:text-2xl md:text-3xl">
                  Find teammates matched to your stack.
                </span>
              </h2>
            </div>

            {/* Styled Filter Pills placed directly beneath heading */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs font-bold font-tagline">
              {['All', 'Web Dev', 'AI & ML', 'Mobile', 'Cloud & DevOps', 'Systems & Low-Level', 'Cybersecurity', 'Data Eng', 'Game Dev', 'Open Source', 'Hardware'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedDomainFilter(filter)}
                  className={`px-4 py-2 rounded-full transition-all cursor-pointer whitespace-nowrap shadow-xs border ${selectedDomainFilter === filter
                    ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-md font-extrabold'
                    : 'bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600'
                    }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          >
            {filteredTracks.map((track, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 32, scale: 0.96 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 120, damping: 18 } }
                }}
                whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="group relative rounded-3xl bg-black text-white dark:bg-black dark:text-white border border-gray-800 dark:border-gray-800 p-6 shadow-sm hover:border-gray-600 dark:hover:border-gray-700 transition-colors duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Image Thumbnail with Overlay Badges */}
                  <div className="relative h-48 rounded-2xl overflow-hidden mb-5 bg-neutral-900">
                    <img
                      src={track.img}
                      alt={track.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
                    />

                    {/* Gradient overlay for contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                    {/* Badge on Top-Right */}
                    <div className="absolute top-3 right-3 bg-black/90 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                      {track.badge}
                    </div>

                    {/* Active Squads Counter Pill on Bottom-Left */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-black/90 backdrop-blur-md border border-white/20 text-white text-xs font-mono font-bold px-3 py-1 rounded-full">
                      <span>{track.activeSquads}</span>
                    </div>
                  </div>

                  {/* Title & Category Description */}
                  <div className="mb-2">
                    <h3 className="font-tagline font-extrabold text-xl text-white leading-snug">
                      {track.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-400 mb-5 line-clamp-2 leading-relaxed font-sans">
                    {track.desc}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Tags */}
                  <div className="pt-4 border-t border-gray-800 flex flex-wrap gap-1.5 mb-5">
                    {track.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] bg-neutral-900 text-gray-300 border border-gray-800 px-2.5 py-1 rounded-lg font-mono font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Redirect Button to Respective Community Page */}
                  <Link
                    to={`/community?tab=matchmaker&domain=${encodeURIComponent(track.title)}`}
                    onClick={() => setActiveTrack(track.title)}
                    className="w-full bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs py-3 px-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer hover:bg-gray-800 dark:hover:bg-gray-200"
                  >
                    <span>Explore {track.category} Community</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
         HOW CODEHUB WORKS (3-STEP TIMELINE)
      ───────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="font-tagline text-sm sm:text-base font-extrabold uppercase text-gray-400 dark:text-gray-400 mb-3">SIMPLE WORKFLOW</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.15]">
            <BlurTextAnimation text="From concept to shipped project." />
            <span className="text-gray-500 dark:text-gray-400 font-extrabold block mt-2 text-2xl sm:text-3xl">
              <BlurTextAnimation text="Three simple steps to build with your squad." />
            </span>
          </h2>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {[
            {
              step: '1',
              title: 'Create Your Profile',
              desc: 'List your tech stack (React, Python, Flutter), your college chapter, and what you want to build next.',
              icon: UserPlus,
            },
            {
              step: '2',
              title: 'Match or Join a Squad',
              desc: 'Find developers with complementary skills or start your own public project space to recruit teammates.',
              icon: Users,
            },
            {
              step: '3',
              title: 'Build, Ship & Flex',
              desc: 'Code live in real-time workspaces, complete Kanban sprints, collect Aura Points, and publish your live app.',
              icon: Rocket,
            }
          ].map((item, idx) => {
            const StepIcon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 40, scale: 0.94 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 110, damping: 16 } }
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                className="bg-black text-white dark:bg-black dark:text-white border border-gray-800 dark:border-gray-800 p-8 rounded-3xl pointer-events-none select-none cursor-default shadow-xs hover:border-gray-700 transition-colors"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center shadow-xs">
                    <StepIcon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-400 bg-neutral-900/90 px-3 py-1 rounded-full border border-neutral-800">
                    STEP 0{item.step}
                  </span>
                </div>

                <h3 className="font-tagline font-extrabold text-xl text-white mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* ─────────────────────────────────────────────
         INTEGRATIONS & DEV TOOLS
      ───────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-transparent">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-tagline text-sm sm:text-base font-extrabold uppercase text-gray-400 dark:text-gray-400 mb-3">DEV ECOSYSTEM</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.15] mb-8">
            <BlurTextAnimation text="Natively integrated with your dev stack." />
            <span className="text-gray-400 font-extrabold block mt-2 text-xl sm:text-2xl">
              <BlurTextAnimation text="Connect GitHub, VS Code, Slack & cloud platforms in seconds." />
            </span>
          </h2>

          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
          >
            {[
              'GitHub',
              'VS Code',
              'Docker',
              'Kubernetes',
              'PostgreSQL',
              'Redis',
              'Next.js',
              'Supabase',
              'Vercel',
              'AWS',
              'FastAPI',
              'Tailwind',
              'TypeScript',
              'Rust',
              'Slack',
              'Discord',
            ].map((tool, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 14 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 18 } }
                }}
                whileHover={{ scale: 1.08, y: -2 }}
                className="px-4 py-2.5 rounded-full font-tagline font-bold text-xs bg-neutral-900 text-gray-300 border border-gray-800 hover:border-gray-600 hover:text-white transition-all shadow-xs pointer-events-none select-none cursor-default flex items-center justify-center whitespace-nowrap"
              >
                {tool}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────
         TECH NEWS & PULSE
      ───────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-6xl mx-auto" id="news">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-tagline text-sm sm:text-base font-extrabold uppercase text-gray-400 dark:text-gray-400 mb-2">STAY INFORMED</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.15]">
              <BlurTextAnimation text="Community pulse & tech news." />
              <span className="text-gray-500 dark:text-gray-400 font-extrabold block mt-1 text-2xl sm:text-3xl">
                <BlurTextAnimation text="Articles, dev trends & student project showcases." />
              </span>
            </h2>
          </div>
          <Link
            to="/news"
            className="text-xs sm:text-sm font-extrabold text-gray-900 dark:text-white flex items-center gap-2 shrink-0 hover:underline font-tagline bg-gray-100 dark:bg-gray-900 px-5 py-2.5 rounded-full border border-gray-200 dark:border-gray-800 transition-all hover:border-gray-400 dark:hover:border-gray-600 shadow-xs"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.13 } } }}
        >
          {newsItems.map((item, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 36, scale: 0.97 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 115, damping: 17 } }
              }}
              whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="group rounded-3xl bg-black text-white dark:bg-black dark:text-white border border-gray-800 dark:border-gray-800 p-6 flex flex-col justify-between shadow-xs transition-colors duration-300 overflow-hidden"
            >
              <div>
                {/* Image Banner */}
                <div className="h-48 rounded-2xl overflow-hidden mb-5 bg-neutral-900 relative">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute top-3 left-3 bg-black/90 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                    {item.tags[0]}
                  </div>
                </div>

                {/* Date & Read Time */}
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-3 font-mono font-semibold">
                  <span>{item.date}</span>
                  <span>•</span>
                  <span>{item.readTime}</span>
                </div>

                {/* Article Title */}
                <h3 className="font-tagline font-extrabold text-lg sm:text-xl text-white leading-snug mb-3 group-hover:text-gray-300 transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Read Article Button Link */}
              <div className="pt-4 border-t border-gray-800 flex items-center justify-between mt-4">
                <Link
                  to="/news"
                  className="text-xs font-bold text-white flex items-center gap-1.5 hover:underline font-mono"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ─────────────────────────────────────────────
         FAQ ACCORDION & JOINING PLATFORM HERO BANNER
      ───────────────────────────────────────────── */}
      <section className="py-20 px-6 max-w-5xl mx-auto" id="questions">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="font-tagline text-sm sm:text-base font-extrabold uppercase text-gray-400 dark:text-gray-400 mb-3">GOT QUESTIONS?</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.15]">
            <BlurTextAnimation text="Everything you need to know." />
            <span className="text-gray-500 dark:text-gray-400 font-extrabold block mt-2 text-2xl sm:text-3xl">
              <BlurTextAnimation text="Clear answers about CodeHub squads & workspaces." />
            </span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <motion.div
                key={idx}
                className="border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden transition-all shadow-xs hover:border-gray-400 dark:hover:border-gray-700 bg-white dark:bg-gray-900/60"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-6 text-left font-tagline font-extrabold text-base sm:text-lg text-gray-900 dark:text-white cursor-pointer select-none gap-4"
                >
                  <span>{faq.q}</span>
                  <div className={`w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center font-bold text-sm shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-black text-white dark:bg-white dark:text-black' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="px-6 pb-6 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-sans border-t border-gray-100 dark:border-gray-800/80 pt-4"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Full-Width Grand Joining Platform Banner */}
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: 'spring', stiffness: 100, damping: 18, delay: 0.1 }}
          className="relative mt-20 rounded-3xl border border-gray-200 dark:border-gray-800 p-8 sm:p-14 text-center bg-gray-50 dark:bg-gray-900/90 shadow-2xl overflow-hidden"
        >
          <h3 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight max-w-3xl mx-auto">
            Stop coding solo.
            <span className="text-gray-500 dark:text-gray-400 font-extrabold block mt-2 text-2xl sm:text-4xl">
              Build proof-of-work projects together.
            </span>
          </h3>

          <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg mt-4 max-w-2xl mx-auto leading-relaxed font-medium">
            Connect with complementary coders, organize project sprints, and launch real-world applications with your squad. 100% free forever for students.
          </p>

          <motion.div
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
          >
            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 18 } } }}
              className="w-full sm:w-auto"
            >
              <Link
                to="/signup"
                className="w-full sm:w-auto bg-black text-white dark:bg-white dark:text-black px-9 py-4 rounded-full font-bold text-sm text-center shadow-xl flex items-center justify-center gap-2 cursor-pointer hover:opacity-90 transition"
              >
                <span>Spin Up Workspace</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </Link>
            </motion.div>
            <motion.div
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 18 } } }}
              className="w-full sm:w-auto"
            >
              <Link
                to="/tasks"
                className="w-full sm:w-auto border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 px-9 py-4 rounded-full font-bold text-sm text-center hover:bg-white dark:hover:bg-gray-800 transition cursor-pointer block"
              >
                Browse Public Projects
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Landing;
