import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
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

const Tasks = () => {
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
  const [showAddModal, setShowAddModal] = useState(false);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Migrate Three.js particle canvas to React 19 Fiber',
      desc: 'Refactor background particle mesh into modular R3F Canvas components.',
      domain: 'Web Development',
      status: 'In Progress',
      priority: 'High',
      assignee: 'Alex',
      tag: 'Graphics',
    },
    {
      id: 2,
      title: 'Train LLM RAG Pipeline for CodeHub QA Assistant',
      desc: 'Fine-tune Llama-3 model on repository documentation and Q&A threads.',
      domain: 'AI & ML',
      status: 'To Do',
      priority: 'High',
      assignee: 'Sophia',
      tag: 'ML Model',
    },
    {
      id: 3,
      title: 'Setup Flutter offline database sync for mobile app',
      desc: 'Implement Hive local database with Supabase real-time subscription listener.',
      domain: 'App Dev',
      status: 'In Progress',
      priority: 'Medium',
      assignee: 'Mateo',
      tag: 'Mobile',
    },
    {
      id: 4,
      title: 'Flash ESP32 MQTT telemetry firmware for IoT sensor hub',
      desc: 'Configure Wi-Fi reconnect loop and JSON payload parsing for sensor mesh.',
      domain: 'IoT & Hardware',
      status: 'Review',
      priority: 'Medium',
      assignee: 'Aisha',
      tag: 'Hardware',
    },
    {
      id: 5,
      title: 'Perform automated SAIF security audit on GCS buckets',
      desc: 'Verify CORS policy headers and IAM policy roles across cloud storage resources.',
      domain: 'Cybersecurity',
      status: 'Done',
      priority: 'High',
      assignee: 'Marcus',
      tag: 'Security',
    },
    {
      id: 6,
      title: 'Publish open-source CLI package for workspace scaffolding',
      desc: 'Create npm package create-codehub-workspace with Vite template generators.',
      domain: 'Open Source',
      status: 'Done',
      priority: 'Low',
      assignee: 'Elena',
      tag: 'DevOps',
    },
  ]);

  const [newTask, setNewTask] = useState({
    title: '',
    desc: '',
    domain: 'Web Development',
    status: 'To Do',
    priority: 'Medium',
    assignee: 'You',
    tag: 'Feature',
  });

  const columns = ['To Do', 'In Progress', 'Review', 'Done'];

  const filteredTasks = tasks.filter(
    (t) => selectedDomain === 'All Domains' || t.domain === selectedDomain
  );

  const moveTask = (id, newStatus) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
    toast.success(`Task moved to ${newStatus}`);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.title) {
      toast.error('Task title is required.');
      return;
    }

    const created = {
      id: Date.now(),
      ...newTask,
    };

    setTasks([...tasks, created]);
    setShowAddModal(false);
    setNewTask({
      title: '',
      desc: '',
      domain: 'Web Development',
      status: 'To Do',
      priority: 'Medium',
      assignee: 'You',
      tag: 'Feature',
    });
    toast.success('Task created successfully!');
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
            CODEHUB KANBAN BOARD
          </motion.p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            <AnimatedTitle text="Track tasks." />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 dark:text-gray-400 text-base md:text-lg mt-3 max-w-xl"
          >
            Kanban boards, sprints, and deadlines – simple enough for student teams across all domain tracks.
          </motion.p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddModal(true)}
          className="bg-black text-white dark:bg-white dark:text-black px-6 py-3 rounded-full font-semibold text-sm transition flex items-center justify-center gap-2 shadow-md cursor-pointer self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Task</span>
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

      {/* Kanban Board Columns (Kangan Board Style matching track.png) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map((col) => {
          const colTasks = filteredTasks.filter((t) => t.status === col);
          const isHighlight = col === 'In Progress';
          return (
            <motion.div
              layout
              key={col}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`rounded-3xl p-6 border transition-colors ${
                isHighlight
                  ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/80'
                  : 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800'
              }`}
            >
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-200 dark:border-gray-800">
                <h3 className="font-extrabold text-lg text-gray-900 dark:text-white flex items-center gap-2">
                  <span>{col}</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-gray-200 dark:bg-gray-800 font-bold">
                    {colTasks.length}
                  </span>
                </h3>
              </div>

              <div className="space-y-4">
                <AnimatePresence>
                  {colTasks.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="py-8 text-center text-xs text-gray-400 border border-dashed border-gray-300 dark:border-gray-800 rounded-2xl"
                    >
                      No tasks in {col}
                    </motion.div>
                  ) : (
                    colTasks.map((t) => (
                      <motion.div
                        layout
                        key={t.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        whileHover={{ y: -4 }}
                        transition={{ type: 'spring', damping: 15 }}
                        className="bg-white dark:bg-black p-5 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-3 hover:shadow-md transition"
                      >
                        <div className="flex items-center justify-between text-[11px] font-semibold">
                          <span className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-gray-700 dark:text-gray-300">
                            {t.domain}
                          </span>
                          <span className="text-gray-500 font-bold">{t.priority}</span>
                        </div>

                        <h4 className="font-bold text-gray-900 dark:text-white text-sm leading-snug">
                          {t.title}
                        </h4>

                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                          {t.desc}
                        </p>

                        <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs">
                          <span className="text-gray-400 font-medium">{t.assignee}</span>

                          <div className="flex flex-wrap gap-1 justify-end">
                            {columns
                              .filter((c) => c !== col)
                              .map((targetCol) => (
                                <motion.button
                                  key={targetCol}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => moveTask(t.id, targetCol)}
                                  className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-[10px] font-semibold transition cursor-pointer"
                                >
                                  → {targetCol}
                                </motion.button>
                              ))}
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Create New Task</h3>
                <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddTask} className="space-y-4 text-xs md:text-sm">
                <div>
                  <label className="block font-semibold mb-1">Title</label>
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    placeholder="Task title..."
                    className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Description</label>
                  <textarea
                    value={newTask.desc}
                    onChange={(e) => setNewTask({ ...newTask, desc: e.target.value })}
                    placeholder="Task details..."
                    rows={3}
                    className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-black dark:focus:border-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-1">Domain</label>
                    <select
                      value={newTask.domain}
                      onChange={(e) => setNewTask({ ...newTask, domain: e.target.value })}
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
                    <label className="block font-semibold mb-1">Status</label>
                    <select
                      value={newTask.status}
                      onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
                      className="w-full bg-gray-50 dark:bg-black border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2 focus:outline-none"
                    >
                      {columns.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-5 py-2 rounded-full border border-gray-300 dark:border-gray-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black font-semibold"
                  >
                    Save Task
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

export default Tasks;
