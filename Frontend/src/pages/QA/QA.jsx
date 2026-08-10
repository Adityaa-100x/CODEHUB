import React, { useState } from 'react';
import { Search, Filter, Plus, ThumbsUp, MessageSquare, CheckCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

// Kinetic Animated Title Component
const AnimatedTitle = ({ text }) => {
  const words = text.split(' ');
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const child = {
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 12, stiffness: 120 } },
    hidden: { opacity: 0, y: 20 },
  };

  return (
    <motion.span className="inline-block" variants={container} initial="hidden" animate="visible">
      {words.map((word, index) => (
        <motion.span variants={child} key={index} className="inline-block mr-2 sm:mr-3">
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

const QA = () => {
  const domains = [
    'All Domains',
    'Web Development',
    'AI & ML',
    'App Dev',
    'IoT & Hardware',
    'Cybersecurity',
    'Open Source',
  ];

  const [selectedDomain, setSelectedDomain] = useState('All Domains');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAskModal, setShowAskModal] = useState(false);
  const [newQuestion, setNewQuestion] = useState({ title: '', domain: 'Web Development', content: '' });

  const [questions, setQuestions] = useState([
    {
      id: 1,
      title: 'How to optimize Three.js particle buffer memory leaks in React fiber?',
      author: 'Alex_dev',
      avatar: 'AD',
      domain: 'Web Development',
      votes: 42,
      answers: 7,
      solved: true,
      time: '2 hours ago',
      content: 'I am rendering points in a Three.js Canvas using @react-three/fiber. When component unmounts, GPU RAM is not reclaimed immediately. How do I dispose geometry cleanly?',
    },
    {
      id: 2,
      title: 'Best practice for fine-tuning Llama-3 with PyTorch and LangChain RAG?',
      author: 'Sophia_AI',
      avatar: 'SA',
      domain: 'AI & ML',
      votes: 35,
      answers: 5,
      solved: true,
      time: '4 hours ago',
      content: 'What chunk size and embedding vector parameters work best for indexing technical codebase markdown files when querying LLMs?',
    },
    {
      id: 3,
      title: 'Flutter real-time Supabase websocket connection drops on iOS background mode',
      author: 'Mateo_App',
      avatar: 'MA',
      domain: 'App Dev',
      votes: 21,
      answers: 3,
      solved: false,
      time: '6 hours ago',
      content: 'When the iOS app goes into background, Supabase realtime channels disconnect. How do I handle auto-reconnect gracefully in Flutter?',
    },
    {
      id: 4,
      title: 'How to parse binary MQTT payload from ESP32 sensor mesh in Node.js backend?',
      author: 'Aisha_IoT',
      avatar: 'AI',
      domain: 'IoT & Hardware',
      votes: 18,
      answers: 2,
      solved: true,
      time: '1 day ago',
      content: 'I am receiving packed C struct bytes over MQTT broker. How do I unpack Floats and Uint16 arrays safely using JavaScript DataView?',
    },
    {
      id: 5,
      title: 'Detecting slopsquatting supply chain attacks in npm packages with GitHub Actions',
      author: 'Marcus_Sec',
      avatar: 'MS',
      domain: 'Cybersecurity',
      votes: 29,
      answers: 4,
      solved: false,
      time: '1 day ago',
      content: 'Is there an open-source scanner rule to verify dependency package names against AI hallucinated package lists during CI/CD builds?',
    },
  ]);

  const filteredQuestions = questions.filter((q) => {
    const matchesDomain = selectedDomain === 'All Domains' || q.domain === selectedDomain;
    const matchesSearch =
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDomain && matchesSearch;
  });

  const handleVote = (id) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, votes: q.votes + 1 } : q)));
    toast.success('Upvoted question!');
  };

  const handleCreateQuestion = (e) => {
    e.preventDefault();
    if (!newQuestion.title || !newQuestion.content) {
      toast.error('Please fill in title and description.');
      return;
    }

    const created = {
      id: Date.now(),
      title: newQuestion.title,
      author: 'You',
      avatar: 'ME',
      domain: newQuestion.domain,
      votes: 1,
      answers: 0,
      solved: false,
      time: 'Just now',
      content: newQuestion.content,
    };

    setQuestions([created, ...questions]);
    setShowAskModal(false);
    setNewQuestion({ title: '', domain: 'Web Development', content: '' });
    toast.success('Question posted successfully!');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="py-12 px-6 md:px-20 max-w-7xl mx-auto space-y-10 text-gray-900 dark:text-gray-100 font-sans bg-white dark:bg-black transition-colors duration-300"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="uppercase tracking-[0.2em] text-xs font-bold text-gray-500 mb-2"
          >
            COMMUNITY KNOWLEDGE HUB
          </motion.p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            <AnimatedTitle text="Beginner Q&A." />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 dark:text-gray-400 text-base md:text-lg mt-3 max-w-xl"
          >
            Ask anything without feeling dumb. Badges and rep keep it fun across all CodeHub domains.
          </motion.p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAskModal(true)}
          className="bg-black text-white dark:bg-white dark:text-black px-6 py-3 rounded-full font-semibold text-sm hover:scale-105 active:scale-95 transition flex items-center justify-center gap-2 shadow-md cursor-pointer self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Ask Question</span>
        </motion.button>
      </div>

      {/* CodeHub Domain Track Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-gray-100 dark:border-gray-800"
      >
        {domains.map((d) => (
          <motion.button
            key={d}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedDomain(d)}
            className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition shrink-0 cursor-pointer ${
              selectedDomain === d
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                : 'bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800'
            }`}
          >
            {d}
          </motion.button>
        ))}
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gray-50 dark:bg-gray-900 p-4 rounded-3xl border border-gray-200 dark:border-gray-800 flex flex-col md:flex-row gap-4 justify-between items-center"
      >
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions or topics..."
            className="w-full bg-white dark:bg-black border border-gray-200 dark:border-gray-800 focus:border-black dark:focus:border-white rounded-full pl-10 pr-4 py-2 text-xs md:text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none transition"
          />
        </div>

        <div className="text-xs text-gray-500 font-semibold">
          Showing <span className="text-gray-900 dark:text-white font-bold">{filteredQuestions.length}</span> questions in{' '}
          <span className="underline">{selectedDomain}</span>
        </div>
      </motion.div>

      {/* Questions List */}
      <motion.div layout className="space-y-6">
        <AnimatePresence>
          {filteredQuestions.map((q, idx) => (
            <motion.div
              layout
              key={q.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-gray-900 p-6 md:p-8 rounded-3xl border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-all duration-300 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-bold text-xs">
                    {q.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-gray-900 dark:text-white">{q.author}</p>
                    <p className="text-xs text-gray-400">{q.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                    {q.domain}
                  </span>
                  {q.solved && (
                    <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1 border border-emerald-200 dark:border-emerald-800">
                      <CheckCircle className="w-3.5 h-3.5" /> Solved
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-snug">
                {q.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {q.content}
              </p>

              <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleVote(q.id)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-800 text-xs font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{q.votes} Upvotes</span>
                </motion.button>

                <span className="text-xs font-semibold text-gray-500 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-gray-400" />
                  {q.answers} Answers
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Ask Question Modal */}
      <AnimatePresence>
        {showAskModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Ask Question</h3>
                <button onClick={() => setShowAskModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateQuestion} className="space-y-4 text-xs md:text-sm">
                <div>
                  <label className="block font-semibold mb-1">Question Title</label>
                  <input
                    type="text"
                    value={newQuestion.title}
                    onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                    placeholder="What is your question?"
                    className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">CodeHub Domain</label>
                  <select
                    value={newQuestion.domain}
                    onChange={(e) => setNewQuestion({ ...newQuestion, domain: e.target.value })}
                    className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 focus:outline-none"
                  >
                    {domains.filter((d) => d !== 'All Domains').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Question Details</label>
                  <textarea
                    value={newQuestion.content}
                    onChange={(e) => setNewQuestion({ ...newQuestion, content: e.target.value })}
                    placeholder="Explain what you are trying to do..."
                    rows={4}
                    className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white"
                  />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAskModal(false)}
                    className="px-5 py-2 rounded-full border border-gray-300 dark:border-gray-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black font-semibold"
                  >
                    Post Question
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default QA;
