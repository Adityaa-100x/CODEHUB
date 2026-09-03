import { useState } from 'react';
import {
  HelpCircle,
  Plus,
  X,
  Search,
  SlidersHorizontal,
  Check,
  CheckCircle2,
  ThumbsUp,
  MessageSquare,
  Sparkles,
  Tag,
  ArrowRight,
  Send,
  Code2,
  Clock,
  Share2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

const domains = [
  'All Domains',
  'Web Development',
  'AI & ML',
  'App Dev',
  'IoT & Hardware',
  'Cybersecurity',
  'Open Source',
];

const initialQuestions = [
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
    content: 'I am rendering points in a Three.js Canvas using @react-three/fiber. When component unmounts, GPU RAM is not reclaimed immediately. How do I dispose geometry and materials cleanly in the cleanup return?',
    replies: [
      { author: 'Sophia_AI', text: 'Call geometry.dispose() and material.dispose() in useEffect return function!', time: '1 hour ago' },
    ],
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
    content: 'What chunk size and embedding vector parameters work best for indexing technical codebase markdown files when querying local LLMs via Ollama?',
    replies: [],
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
    content: 'When the iOS app goes into background, Supabase realtime channels disconnect. How do I handle auto-reconnect gracefully in Flutter without spamming reconnect requests?',
    replies: [],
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
    content: 'I am receiving packed C struct bytes over MQTT broker. How do I unpack Floats and Uint16 arrays safely using JavaScript DataView or Buffer module?',
    replies: [],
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
    replies: [],
  },
];

const QA = () => {
  const [questions, setQuestions] = useState(initialQuestions);
  const [selectedDomain, setSelectedDomain] = useState('All Domains');
  const [activeNavTab, setActiveNavTab] = useState('all'); // 'all', 'solved', 'unsolved', 'top'
  const [searchQuery, setSearchQuery] = useState('');
  const [showAskModal, setShowAskModal] = useState(false);
  const [votedQuestionIds, setVotedQuestionIds] = useState([]);
  const [expandedReplies, setExpandedReplies] = useState({});
  const [replyInputs, setReplyInputs] = useState({});

  const [newQuestion, setNewQuestion] = useState({
    title: '',
    domain: 'Web Development',
    content: '',
  });

  // Filter Questions
  const filteredQuestions = questions.filter((q) => {
    const matchesDomain =
      selectedDomain === 'All Domains' || q.domain === selectedDomain;

    let matchesNav = true;
    if (activeNavTab === 'solved') matchesNav = q.solved;
    if (activeNavTab === 'unsolved') matchesNav = !q.solved;
    if (activeNavTab === 'top') matchesNav = q.votes >= 25;

    const matchesSearch =
      !searchQuery ||
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.author.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesDomain && matchesNav && matchesSearch;
  });

  const handleVote = (id) => {
    const hasVoted = votedQuestionIds.includes(id);
    if (hasVoted) {
      setQuestions(questions.map((q) => (q.id === id ? { ...q, votes: q.votes - 1 } : q)));
      setVotedQuestionIds(votedQuestionIds.filter((vId) => vId !== id));
      toast.info('Upvote removed');
    } else {
      setQuestions(questions.map((q) => (q.id === id ? { ...q, votes: q.votes + 1 } : q)));
      setVotedQuestionIds([...votedQuestionIds, id]);
      toast.success('Upvoted question!');
    }
  };

  const handleCreateQuestion = (e) => {
    e.preventDefault();
    if (!newQuestion.title.trim() || !newQuestion.content.trim()) {
      toast.error('Please provide both title and question description.');
      return;
    }

    const created = {
      id: Date.now(),
      title: newQuestion.title.trim(),
      author: 'You',
      avatar: 'ME',
      domain: newQuestion.domain,
      votes: 1,
      answers: 0,
      solved: false,
      time: 'Just now',
      content: newQuestion.content.trim(),
      replies: [],
    };

    setQuestions([created, ...questions]);
    setShowAskModal(false);
    setNewQuestion({ title: '', domain: 'Web Development', content: '' });
    toast.success('Question posted to community!');
  };

  const handleAddReply = (e, qId) => {
    e.preventDefault();
    const text = (replyInputs[qId] || '').trim();
    if (!text) return;

    const newReply = {
      author: 'You',
      text,
      time: 'Just now',
    };

    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === qId) {
          return {
            ...q,
            answers: q.answers + 1,
            replies: [...(q.replies || []), newReply],
          };
        }
        return q;
      })
    );

    setReplyInputs((prev) => ({ ...prev, [qId]: '' }));
    toast.success('Answer submitted!');
  };

  const solvedCount = questions.filter((q) => q.solved).length;
  const unsolvedCount = questions.filter((q) => !q.solved).length;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-[1550px] mx-auto space-y-8 font-sans">
      {/* ─────────────────────────────────────────────
         TOP HEADER CARD (Matching Community.jsx)
      ───────────────────────────────────────────── */}
      <div className="bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-black dark:text-white" />
            <span>KNOWLEDGE & DEBUG EXCHANGE</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-gray-900 dark:text-white font-tagline tracking-tight">
            Developer Q&A & Technical Hub
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">
            Ask questions without feeling dumb, collaborate on code snippets, resolve compiler bugs, and share solutions.
          </p>
        </div>

        <button
          onClick={() => setShowAskModal(true)}
          className="bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs px-5 py-3 rounded-2xl shadow-sm flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer self-start md:self-auto shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Ask Question</span>
        </button>
      </div>

      {/* ─────────────────────────────────────────────
         MAIN 3-COLUMN DASHBOARD GRID
      ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ── LEFT COLUMN: MODULE NAVIGATION & DOMAINS (3 Cols) ── */}
        <div className="lg:col-span-3 space-y-6">
          {/* Main Navigation Modules List */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-4 shadow-sm space-y-1">
            <span className="text-[10px] font-mono font-extrabold uppercase text-gray-400 px-3 py-2 block tracking-widest">
              NAVIGATION
            </span>

            {[
              { id: 'all', label: 'All Questions', icon: MessageSquare, count: questions.length },
              { id: 'solved', label: 'Solved Threads', icon: CheckCircle2, count: solvedCount },
              { id: 'unsolved', label: 'Unsolved & Open', icon: Clock, count: unsolvedCount },
              { id: 'top', label: 'Top Voted', icon: ThumbsUp, count: questions.filter((q) => q.votes >= 25).length },
            ].map((module) => {
              const Icon = module.icon;
              const isActive = activeNavTab === module.id;
              return (
                <button
                  key={module.id}
                  onClick={() => setActiveNavTab(module.id)}
                  className={`w-full text-left px-4 py-3 rounded-2xl transition-all cursor-pointer flex items-center justify-between font-extrabold text-xs sm:text-sm ${
                    isActive
                      ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{module.label}</span>
                  </div>
                  <span
                    className={`text-[10px] font-mono font-extrabold px-2 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-white/20 dark:bg-black/20 text-white dark:text-black'
                        : 'bg-gray-100 dark:bg-neutral-800 text-gray-400'
                    }`}
                  >
                    {module.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Domain Track Filter Widget (Matching Community.jsx) */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs font-mono font-extrabold text-gray-400 uppercase tracking-widest">
              <span>DOMAINS</span>
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </div>

            <div className="space-y-1">
              {domains.map((dom) => (
                <button
                  key={dom}
                  onClick={() => setSelectedDomain(dom)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center justify-between ${
                    selectedDomain === dom
                      ? 'bg-gray-100 dark:bg-neutral-800 text-gray-900 dark:text-white font-extrabold'
                      : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  <span>{dom}</span>
                  {selectedDomain === dom && (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Guidelines & Peer Code Review Box */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs font-mono font-extrabold text-gray-400 uppercase tracking-widest">
              <span>HOW TO GET ANSWERS</span>
              <Sparkles className="w-3.5 h-3.5 text-black dark:text-white" />
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-sans">
              Provide minimal reproducible code snippets, describe expected vs actual behavior, and include framework versions.
            </p>
            <div className="pt-2 border-t border-gray-100 dark:border-neutral-800 text-[11px] font-mono text-gray-500 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" />
              <span>Earn +10 Aura rep per solution</span>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN: QUESTIONS FEED (9 Cols) ── */}
        <div className="lg:col-span-9 space-y-6">
          {/* Filter Bar & Controls (Matching Community.jsx) */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 p-4 rounded-3xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Status Filter Switcher */}
            <div className="flex bg-gray-100 dark:bg-neutral-800 p-1 rounded-2xl text-xs font-bold gap-1 w-full sm:w-auto">
              {[
                { id: 'all', label: 'All' },
                { id: 'solved', label: 'Solved' },
                { id: 'unsolved', label: 'Open' },
                { id: 'top', label: 'Top Voted' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveNavTab(tab.id)}
                  className={`px-3 sm:px-4 py-2 rounded-xl transition cursor-pointer ${
                    activeNavTab === tab.id
                      ? 'bg-white dark:bg-black text-black dark:text-white shadow-xs'
                      : 'text-gray-500 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions or topics..."
                className="w-full bg-gray-100 dark:bg-neutral-800 border-none rounded-2xl text-xs text-gray-900 dark:text-white placeholder-gray-400 pl-10 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Active Filter Pill indicator if domain is filtered */}
          {selectedDomain !== 'All Domains' && (
            <div className="flex items-center justify-between p-3.5 bg-gray-50 dark:bg-neutral-900 rounded-2xl border border-gray-200 dark:border-neutral-800 text-xs font-mono font-semibold">
              <span className="flex items-center gap-1.5 text-gray-900 dark:text-white">
                <Tag className="w-3.5 h-3.5 text-black dark:text-white" /> Filtering domain: <strong>{selectedDomain}</strong>
              </span>
              <button
                onClick={() => setSelectedDomain('All Domains')}
                className="text-gray-500 hover:text-black dark:hover:text-white underline cursor-pointer"
              >
                Clear Filter
              </button>
            </div>
          )}

          {/* Empty State */}
          {filteredQuestions.length === 0 ? (
            <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-12 text-center space-y-4 shadow-sm">
              <Sparkles className="w-10 h-10 mx-auto text-gray-400" />
              <h3 className="text-lg font-bold font-tagline text-gray-900 dark:text-white">
                No Questions Found
              </h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                No questions match your current filters. Be the first to ask in this domain!
              </p>
            </div>
          ) : (
            /* Questions Stream */
            <div className="space-y-4">
              <AnimatePresence>
                {filteredQuestions.map((q) => {
                  const isVoted = votedQuestionIds.includes(q.id);
                  const isRepliesOpen = expandedReplies[q.id];

                  return (
                    <motion.div
                      layout
                      key={q.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-7 shadow-sm hover:border-gray-400 dark:hover:border-neutral-700 transition space-y-4 group"
                    >
                      {/* Card Header: Author & Badges */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-extrabold flex items-center justify-center text-xs font-mono shadow-xs">
                            {q.avatar}
                          </div>
                          <div>
                            <p className="font-bold text-sm text-gray-900 dark:text-white font-tagline">
                              {q.author}
                            </p>
                            <p className="text-[11px] text-gray-400 font-mono">{q.time}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-neutral-700">
                            {q.domain}
                          </span>
                          {q.solved ? (
                            <span className="text-[10px] font-mono font-extrabold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> Solved
                            </span>
                          ) : (
                            <span className="text-[10px] font-mono font-extrabold px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                              Open
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Question Title & Content */}
                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white font-tagline leading-snug group-hover:text-gray-700 dark:group-hover:text-gray-300 transition">
                          {q.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-sans mt-2">
                          {q.content}
                        </p>
                      </div>

                      {/* Action Bar (Votes, Replies Toggle, Share) */}
                      <div className="pt-3 border-t border-gray-100 dark:border-neutral-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleVote(q.id)}
                            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
                              isVoted
                                ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-xs'
                                : 'bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-neutral-700 hover:border-gray-400'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>{q.votes}</span>
                          </button>

                          <button
                            onClick={() =>
                              setExpandedReplies((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                            }
                            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-neutral-700 hover:border-gray-400 transition cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>{q.answers} Answers</span>
                          </button>
                        </div>

                        <button
                          onClick={() => {
                            if (navigator.clipboard) {
                              navigator.clipboard.writeText(window.location.href);
                              toast.success('Question link copied to clipboard!');
                            }
                          }}
                          className="p-2 rounded-xl text-gray-400 hover:text-black dark:hover:text-white transition cursor-pointer"
                          title="Share Link"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Expandable Answers & Inline Reply Section */}
                      {isRepliesOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="pt-3 border-t border-gray-100 dark:border-neutral-800 space-y-3"
                        >
                          {q.replies && q.replies.length > 0 && (
                            <div className="space-y-2">
                              {q.replies.map((rep, rIdx) => (
                                <div
                                  key={rIdx}
                                  className="p-3 bg-gray-50 dark:bg-neutral-800/60 rounded-2xl border border-gray-200 dark:border-neutral-800 text-xs space-y-1"
                                >
                                  <div className="flex items-center justify-between text-[11px] font-mono font-bold text-gray-500">
                                    <span className="text-gray-900 dark:text-white">{rep.author}</span>
                                    <span>{rep.time}</span>
                                  </div>
                                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed font-sans">
                                    {rep.text}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Post an Answer Form */}
                          <form
                            onSubmit={(e) => handleAddReply(e, q.id)}
                            className="flex items-center gap-2 pt-1"
                          >
                            <input
                              type="text"
                              value={replyInputs[q.id] || ''}
                              onChange={(e) =>
                                setReplyInputs((prev) => ({ ...prev, [q.id]: e.target.value }))
                              }
                              placeholder="Write a technical answer or solution..."
                              className="flex-1 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-4 py-2.5 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
                            />
                            <button
                              type="submit"
                              className="p-2.5 bg-black text-white dark:bg-white dark:text-black rounded-2xl font-bold text-xs hover:opacity-90 transition cursor-pointer shrink-0"
                            >
                              <Send className="w-4 h-4" />
                            </button>
                          </form>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* ─────────────────────────────────────────────
         ASK QUESTION MODAL (Matching Community.jsx)
      ───────────────────────────────────────────── */}
      <AnimatePresence>
        {showAskModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-neutral-800">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-black dark:text-white" />
                  <h3 className="text-lg font-black text-gray-900 dark:text-white font-tagline">
                    Ask Community Question
                  </h3>
                </div>
                <button
                  onClick={() => setShowAskModal(false)}
                  className="p-1.5 rounded-full text-gray-400 hover:text-black dark:hover:text-white transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateQuestion} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                    Question Title *
                  </label>
                  <input
                    type="text"
                    value={newQuestion.title}
                    onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                    placeholder="e.g. How to prevent memory leak in Three.js Fiber canvas?"
                    className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-4 py-3 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                    Domain Track
                  </label>
                  <select
                    value={newQuestion.domain}
                    onChange={(e) => setNewQuestion({ ...newQuestion, domain: e.target.value })}
                    className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-3 py-2.5 text-xs text-gray-900 dark:text-white focus:outline-none"
                  >
                    {domains.filter((d) => d !== 'All Domains').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                    Detailed Explanation *
                  </label>
                  <textarea
                    value={newQuestion.content}
                    onChange={(e) => setNewQuestion({ ...newQuestion, content: e.target.value })}
                    placeholder="Describe what you are trying to accomplish, error logs, and what you've tried..."
                    rows={4}
                    className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-4 py-3 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-gray-100 dark:border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setShowAskModal(false)}
                    className="px-5 py-2.5 rounded-2xl border border-gray-200 dark:border-neutral-700 font-bold text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs hover:opacity-90 transition cursor-pointer shadow-sm flex items-center gap-1.5"
                  >
                    <span>Post Question</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QA;
