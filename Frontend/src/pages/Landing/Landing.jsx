import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../../store/useAppStore';

// SECTION 1: HERO - Character-by-character typewriter pop-in animation
const HeroTextAnimation = ({ text }) => {
  const characters = Array.from(text);
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04, delayChildren: 0.1 },
    },
  };
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { type: 'spring', damping: 12, stiffness: 150 },
    },
    hidden: {
      opacity: 0,
      y: 20,
      rotateX: -90,
    },
  };

  return (
    <motion.span
      className="inline-block"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {characters.map((char, index) => (
        <motion.span
          variants={child}
          key={index}
          className="inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
};

// SECTION 2: COMMUNITY - 3D Kinetic Word Wave (rotates up from 3D X-axis)
const WaveTextAnimation = ({ text }) => {
  const words = text.split(' ');
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.09 },
    },
  };
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: { type: 'spring', damping: 14, stiffness: 120 },
    },
    hidden: {
      opacity: 0,
      y: 35,
      rotateX: -60,
      scale: 0.9,
    },
  };

  return (
    <motion.span
      className="inline-block perspective-500"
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

// SECTION 3: TRACKS - Blur & Fade Reveal
const BlurTextAnimation = ({ text }) => {
  const words = text.split(' ');
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.07 },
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
      filter: 'blur(10px)',
      y: 10,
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

// SECTION 4: HOW IT WORKS - Slide-Right Stagger Reveal
const SlideTextAnimation = ({ text }) => {
  const words = text.split(' ');
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };
  const child = {
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', damping: 15, stiffness: 100 },
    },
    hidden: {
      opacity: 0,
      x: -30,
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

// SECTION 5: TESTIMONIALS - Bouncy Scale Pop Reveal
const BounceTextAnimation = ({ text }) => {
  const words = text.split(' ');
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.09 },
    },
  };
  const child = {
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', damping: 10, stiffness: 140 },
    },
    hidden: {
      opacity: 0,
      scale: 0.7,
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

// Stat counter sub-component with spring count up animation
const StatCounter = ({ target, label, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1600;
    const stepTime = 16;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="text-center">
      <p className="text-3xl md:text-4xl font-bold stat-num text-gray-900 dark:text-white">
        {count.toLocaleString('en-US')}{suffix}
      </p>
      <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm mt-1">{label}</p>
    </div>
  );
};

const Landing = () => {
  const { setDemoOpen, setActiveTrack } = useAppStore();
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const tracks = [
    {
      title: 'Web Development',
      tag: 'TRACK',
      desc: 'React, Next.js, and full-stack collabs.',
      img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=400&auto=format&fit=crop',
    },
    {
      title: 'AI & ML',
      tag: 'TRACK',
      desc: 'CV, NLP, GenAI apps, and notebooks.',
      img: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=400&auto=format&fit=crop',
    },
    {
      title: 'App Dev',
      tag: 'TRACK',
      desc: 'Flutter, RN, and shipping real apps.',
      img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop',
    },
    {
      title: 'IoT & Hardware',
      tag: 'TRACK',
      desc: 'Arduino, sensors, and dashboards.',
      img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&auto=format&fit=crop',
    },
    {
      title: 'Cybersecurity',
      tag: 'TRACK',
      desc: 'CTF, bounties, and security tooling.',
      img: 'https://images.unsplash.com/photo-1504805572947-34fad45aed93?q=80&w=400&auto=format&fit=crop',
    },
    {
      title: 'Open Source',
      tag: 'TRACK',
      desc: 'Contribute to real-world repositories.',
      img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=400&auto=format&fit=crop',
    },
  ];

  const newsItems = [
    {
      title: 'Understanding Over Origin',
      date: 'Jul 28, 2026',
      tags: ['ai', 'programming'],
      url: 'https://dev.to',
      img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=300&auto=format&fit=crop',
    },
    {
      title: 'Slopsquatting: The Supply Chain Attack That Weaponizes AI Hallucinations',
      date: 'Jul 28, 2026',
      tags: ['security', 'ai'],
      url: 'https://dev.to',
      img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=300&auto=format&fit=crop',
    },
    {
      title: 'The Junior Developer Pipeline Is Broken... And AI Broke It',
      date: 'Jul 27, 2026',
      tags: ['ai', 'discuss'],
      url: 'https://dev.to',
      img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=300&auto=format&fit=crop',
    },
  ];

  const faqs = [
    {
      q: 'How does the chat system work?',
      a: 'Topic-based rooms like Web Dev, AI, App Dev, IoT. Real-time collaboration with fellow developers.',
    },
    {
      q: 'How do I build reputation?',
      a: 'Answer questions, maintain streaks, and ship verified projects to earn badges and climb the leaderboards.',
    },
    {
      q: 'Is CodeHub free?',
      a: 'Yes — all core collaboration features are completely free for students and developers worldwide.',
    },
  ];

  return (
    <div className="relative text-gray-900 dark:text-gray-100 font-sans bg-white dark:bg-black transition-colors duration-300">
      {/* ----------------- HERO SECTION ----------------- */}
      <section className="flex flex-col items-center text-center pt-16 md:pt-24 pb-12 px-6 relative overflow-hidden" id="heroSection">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="uppercase tracking-[0.25em] text-xs text-gray-500 font-bold mb-4"
        >
          BUILT FOR DEVELOPERS
        </motion.p>

        {/* Section 1 Unique Character Pop-In Text Animation */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight max-w-4xl tracking-tight text-gray-900 dark:text-white pb-2">
          <HeroTextAnimation text="The coder’s playground." />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-2xl text-gray-500 dark:text-gray-400 font-medium mt-6 max-w-3xl leading-snug"
        >
          Share ideas. Collaborate. Track progress. Ship real projects with developers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mt-10 z-10"
        >
          <a
            href="/signup"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black text-white dark:bg-white dark:text-black px-7 py-3.5 rounded-full font-semibold text-sm md:text-base hover:scale-105 active:scale-95 transition-all shadow-md inline-block"
          >
            Get Started – It’s Free
          </a>

          <button
            onClick={() => setDemoOpen(true)}
            className="border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 px-7 py-3.5 rounded-full font-semibold text-sm md:text-base hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer"
          >
            Watch Demo
          </button>
        </motion.div>
      </section>

      {/* ----------------- STATS SECTION ----------------- */}
      <section className="mt-12 px-6 md:px-20 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 py-8 md:py-10 px-6 md:px-10 transition-colors duration-300"
        >
          <StatCounter target={12000} suffix="+" label="Active coders" />
          <StatCounter target={3200} label="Projects shipped" />
          <StatCounter target={48000} label="Questions solved" />
          <StatCounter target={140} suffix="+" label="Campus chapters" />
        </motion.div>
      </section>

      {/* ----------------- FEATURES SECTION ----------------- */}
      <section className="mt-24 px-6 md:px-20" id="community">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              {/* Section 2 Unique 3D Kinetic Wave Text Animation */}
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
                <WaveTextAnimation text="Build with people like you." />
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg mt-3 max-w-xl">
                Skip the awkward cold DMs. CodeHub matches you with developers building similar things.
              </p>
            </div>
            <p className="text-gray-400 text-sm md:text-base">
              Channels, teams, tasks, standups – all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14 text-center">
            {/* Card 1: Find teammates */}
            <motion.a
              href="/teammates"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="block group cursor-pointer text-left"
            >
              <div className="bg-gray-100 dark:bg-gray-900 rounded-3xl h-64 overflow-hidden group-hover:shadow-2xl transition-all shadow-sm border border-gray-200 dark:border-gray-800">
                <img
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop"
                  alt="Developers pair programming"
                  className="img-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-bold mt-6 text-gray-900 dark:text-white group-hover:underline">
                Find teammates.
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg mt-2 max-w-xs leading-relaxed">
                Match with peers for hackathons, capstone projects, or startups.
              </p>
            </motion.a>

            {/* Card 2: Track tasks */}
            <motion.a
              href="/tasks"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="block group cursor-pointer text-left"
            >
              <div className="bg-gray-100 dark:bg-gray-900 rounded-3xl h-64 overflow-hidden group-hover:shadow-2xl transition-all shadow-sm flex items-center justify-center p-2 border border-gray-200 dark:border-gray-800">
                <img
                  src="/track.png"
                  alt="Kanban board illustration"
                  className="img-cover object-contain group-hover:scale-105 transition-transform duration-500 rounded-2xl"
                />
              </div>
              <h3 className="text-2xl font-bold mt-6 text-gray-900 dark:text-white group-hover:underline">
                Track tasks.
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg mt-2 max-w-xs leading-relaxed">
                Kanban boards, sprints, and deadlines – simple enough for student teams.
              </p>
            </motion.a>

            {/* Card 3: Beginner Q&A */}
            <motion.a
              href="/qa"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="block group cursor-pointer text-left"
            >
              <div className="bg-gray-100 dark:bg-gray-900 rounded-3xl h-64 overflow-hidden group-hover:shadow-2xl transition-all shadow-sm border border-gray-200 dark:border-gray-800">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
                  alt="Community Q&A discussion"
                  className="img-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-bold mt-6 text-gray-900 dark:text-white group-hover:underline">
                Beginner Q&A.
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg mt-2 max-w-xs leading-relaxed">
                Ask anything without feeling dumb. Badges and rep keep it fun.
              </p>
            </motion.a>
          </div>
        </div>
      </section>

      {/* ----------------- TRACKS SECTION ----------------- */}
      <section className="mt-24 px-6 md:px-20" id="projects">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            {/* Section 3 Unique Blur Text Animation */}
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              <BlurTextAnimation text="Pick a track, or mix them." />
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base max-w-md">
              Join public workspaces focused on your favourite domain.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tracks.map((track, idx) => (
              <motion.a
                key={idx}
                href={`/teammates?domain=${encodeURIComponent(track.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                onClick={() => setActiveTrack(track.title)}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:border-gray-400 dark:hover:border-gray-700 cursor-pointer block"
              >
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                    <img src={track.img} alt={track.title} className="img-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-[0.2em]">
                      {track.tag}
                    </p>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 truncate">
                      {track.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2">{track.desc}</p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------- HOW CODEHUB WORKS ----------------- */}
      <section className="mt-24 px-6 md:px-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Steps Text */}
          <div>
            {/* Section 4 Unique Slide-Right Text Animation */}
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-6">
              <SlideTextAnimation text="How CodeHub works." />
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-10 max-w-2xl text-base">
              In three simple steps, go from idea to shipped project.
            </p>

            <ol className="space-y-8">
              <li className="flex gap-4 group">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-sm font-semibold mt-1 group-hover:scale-110 transition-transform">
                  1
                </div>
                <div>
                  <a
                    href="/profile"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lg text-gray-900 dark:text-white group-hover:underline block"
                  >
                    Create your profile.
                  </a>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Tell us your skills and what you want to build.
                  </p>
                </div>
              </li>

              <li className="flex gap-4 group">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-sm font-semibold mt-1 group-hover:scale-110 transition-transform">
                  2
                </div>
                <div>
                  <a
                    href="/teammates"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lg text-gray-900 dark:text-white group-hover:underline block"
                  >
                    Join or start a team.
                  </a>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Find open projects or create your own.
                  </p>
                </div>
              </li>

              <li className="flex gap-4 group">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-sm font-semibold mt-1 group-hover:scale-110 transition-transform">
                  3
                </div>
                <div>
                  <a
                    href="/tasks"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lg text-gray-900 dark:text-white group-hover:underline block"
                  >
                    Ship and get noticed.
                  </a>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    Share demos and get feedback from the community.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* Code Window Card Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800"
          >
            <div className="w-full h-full bg-black p-6 flex flex-col justify-end relative">
              {/* Abstract code lines visual */}
              <div className="absolute inset-0 p-6 font-mono text-[10px] sm:text-xs text-gray-500/40 overflow-hidden select-none pointer-events-none leading-relaxed">
                <p>import &#123; useState, useEffect &#125; from 'react';</p>
                <p>import &#123; supabase &#125; from '@/lib/supabase';</p>
                <br />
                <p>export default function Workspace() &#123;</p>
                <p className="pl-4">const [tasks, setTasks] = useState([]);</p>
                <p className="pl-4">const [team, setTeam] = useState(['Asha', 'Rahul']);</p>
                <br />
                <p className="pl-4">useEffect(() =&gt; &#123;</p>
                <p className="pl-8">supabase.from('projects').on('INSERT', payload =&gt; &#123;</p>
                <p className="pl-12">console.log('New commit received', payload);</p>
                <p className="pl-12 ml-4 mt-2 mb-2 w-32 h-2 bg-indigo-500 rounded-full animate-pulse"></p>
                <p className="pl-8">&#125;).subscribe();</p>
                <p className="pl-4">&#125;, []);</p>
                <br />
                <p className="pl-4">return (</p>
                <p className="pl-8">&lt;div className="kanban-board"&gt;</p>
                <p className="pl-12">&lt;Team members=&#123;team&#125; /&gt;</p>
                <p className="pl-12">&lt;TaskList data=&#123;tasks&#125; /&gt;</p>
                <p className="pl-8">&lt;/div&gt;</p>
                <p className="pl-4">)</p>
                <p>&#125;</p>
                <p className="mt-4 opacity-50">/* System ready... */</p>
              </div>

              {/* Foreground Floating UI card */}
              <motion.div
                whileHover={{ y: -4 }}
                className="relative z-10 bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 ml-auto w-4/5 md:w-3/4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center shrink-0">
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold text-lg">🚀</span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900 dark:text-white">Project deployed!</p>
                    <p className="text-xs text-gray-500">Live on production</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-green-500 rounded-full"></div>
                  </div>
                  <p className="text-xs text-right text-green-500 font-medium">Tests passed</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ----------------- TECH & CODE NEWS SECTION ----------------- */}
      <section className="mt-24 px-6 md:px-20" id="news">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
              <BlurTextAnimation text="Tech & Code News" />
            </h2>
            <div className="flex items-center gap-1.5 px-2 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full animate-pulse">
              <div className="w-2 h-2 bg-rose-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.6)]"></div>
            </div>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-lg mt-2">
            Fresh updates in AI, tools, frameworks, and security fetched in real-time.
          </p>

          <div className="mt-10 space-y-6">
            {newsItems.map((item, idx) => (
              <motion.a
                key={idx}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex items-center gap-6 p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300 group block"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 bg-gray-100 dark:bg-gray-800">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="img-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white group-hover:underline line-clamp-2">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
                    <span>{item.date}</span>
                    <span>•</span>
                    {item.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>


      {/* ----------------- FAQ & CTA SECTION ----------------- */}
      <section className="mt-24 px-6 md:px-20 mb-24" id="questions">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">FAQ</h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg mt-2">Common questions about the platform.</p>

            <div className="mt-10 space-y-4 max-w-xl">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => toggleFaq(idx)}
                    className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 cursor-pointer hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-center justify-between text-base md:text-lg font-semibold text-gray-900 dark:text-white">
                      <span className="flex items-center gap-3">
                        <span className="text-2xl font-bold">{isOpen ? '−' : '+'}</span>
                        {faq.q}
                      </span>
                    </div>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-gray-600 dark:text-gray-400 mt-4 pl-8 text-sm leading-relaxed overflow-hidden"
                        >
                          {faq.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="rounded-3xl border border-gray-200 dark:border-gray-800 px-8 py-10 shadow-sm bg-white dark:bg-gray-900">
              <p className="text-xs font-semibold tracking-[0.25em] text-gray-400 uppercase mb-3">
                START IN MINUTES
              </p>

              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white leading-snug">
                Spin up your first project space today.
              </h3>

              <p className="text-gray-500 dark:text-gray-400 mt-4 text-sm md:text-base leading-relaxed">
                Invite friends or get matched with teammates. No complex setup.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black text-white dark:bg-white dark:text-black px-7 py-3 rounded-full font-semibold text-sm md:text-base hover:scale-105 active:scale-95 hover:shadow-xl transition-all shadow-md text-center inline-block"
                >
                  Create Workspace
                </a>

                <a
                  href="/tasks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 px-7 py-3 rounded-full font-semibold text-sm md:text-base hover:bg-gray-100 dark:hover:bg-gray-800 transition text-center inline-block"
                >
                  Browse Public Projects
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
