import { useState, useEffect } from 'react';
import {
  Kanban,
  Plus,
  X,
  Search,
  Check,
  Sparkles,
  ArrowRight,
  Trash2,
  List,
  Grid,
  FolderGit2,
  UserPlus,
  Briefcase,
  Layers,
  ChevronDown,
  Award,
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

const columns = ['To Do', 'In Progress', 'Review', 'Done'];

// Initial Projects Dataset
const defaultProjects = [
  {
    id: 'proj_1',
    title: 'Three.js Spatial Graphics Canvas',
    domain: 'Web Development',
    desc: 'Refactoring high-performance 3D interactive particle background into modular React 19 Fiber components.',
    techStack: ['React 19', 'Three.js', 'Vite', 'Tailwind'],
    isOwner: true,
    isJoined: true,
    ownerName: 'You (Lead)',
    squad: [
      { name: 'You', role: 'Frontend Lead', avatar: 'ME', isLead: true },
      { name: 'Alex_dev', role: '3D Graphics Eng', avatar: 'AD' },
      { name: 'Elena_V', role: 'Shader Specialist', avatar: 'EV' },
    ],
    openRoles: ['WebGL Optimizer', 'Performance QA'],
    tasks: [
      {
        id: 101,
        title: 'Migrate particle canvas to React 19 Fiber',
        desc: 'Refactor background particle mesh into modular R3F Canvas components.',
        domain: 'Web Development',
        status: 'In Progress',
        priority: 'High',
        assignee: 'Alex_dev',
        tag: 'Graphics',
      },
      {
        id: 102,
        title: 'Implement GPU buffer memory leak cleanup',
        desc: 'Dispose geometry and material buffers properly when canvas unmounts.',
        domain: 'Web Development',
        status: 'To Do',
        priority: 'High',
        assignee: 'Elena_V',
        tag: 'Memory',
      },
      {
        id: 103,
        title: 'Optimize frame pacing on 120Hz mobile screens',
        desc: 'Tune requestAnimationFrame throttling and camera delta lerp rates.',
        domain: 'Web Development',
        status: 'Review',
        priority: 'Medium',
        assignee: 'You',
        tag: 'Optimization',
      },
      {
        id: 104,
        title: 'Document shader parameters in project Wiki',
        desc: 'Add Markdown specification for uniforms and vertex attributes.',
        domain: 'Web Development',
        status: 'Done',
        priority: 'Low',
        assignee: 'Alex_dev',
        tag: 'Docs',
      },
    ],
  },
  {
    id: 'proj_2',
    title: 'CodeHub AI Copilot & Local RAG',
    domain: 'AI & ML',
    desc: 'Local developer assistant with Ollama quantizations, vector embeddings, and repository code search.',
    techStack: ['Python', 'PyTorch', 'Ollama', 'FastAPI'],
    isOwner: false,
    isJoined: true,
    ownerName: 'Sophia_AI',
    squad: [
      { name: 'Sophia_AI', role: 'ML Lead', avatar: 'SA', isLead: true },
      { name: 'You', role: 'Fullstack Eng', avatar: 'ME' },
      { name: 'Marcus_Sec', role: 'Cloud Infrastructure', avatar: 'MS' },
    ],
    openRoles: ['Vector Search Specialist'],
    tasks: [
      {
        id: 201,
        title: 'Train RAG vector embeddings on repository files',
        desc: 'Index markdown and documentation files using nomic-embed-text model.',
        domain: 'AI & ML',
        status: 'In Progress',
        priority: 'High',
        assignee: 'Sophia_AI',
        tag: 'ML Model',
      },
      {
        id: 202,
        title: 'Build streaming response API in FastAPI',
        desc: 'Implement server-sent events (SSE) for incremental token output.',
        domain: 'AI & ML',
        status: 'Done',
        priority: 'High',
        assignee: 'You',
        tag: 'Backend',
      },
      {
        id: 203,
        title: 'Benchmark latency on Apple Silicon & CUDA',
        desc: 'Compare token throughput between M3 Max and RTX 4080 systems.',
        domain: 'AI & ML',
        status: 'To Do',
        priority: 'Medium',
        assignee: 'Marcus_Sec',
        tag: 'Benchmark',
      },
    ],
  },
  {
    id: 'proj_3',
    title: 'Campus Pulse Real-Time Mobile App',
    domain: 'App Dev',
    desc: 'Cross-platform student communication app with offline database sync and campus event notices.',
    techStack: ['Flutter', 'Dart', 'Supabase', 'Hive'],
    isOwner: false,
    isJoined: false,
    ownerName: 'Mateo_App',
    squad: [
      { name: 'Mateo_App', role: 'Mobile Lead', avatar: 'MA', isLead: true },
      { name: 'Aisha_IoT', role: 'API Architect', avatar: 'AI' },
    ],
    openRoles: ['Flutter UI Developer', 'Supabase Realtime Eng', 'QA Tester'],
    tasks: [
      {
        id: 301,
        title: 'Implement Hive offline database sync',
        desc: 'Store posts locally and replay mutations when connectivity is restored.',
        domain: 'App Dev',
        status: 'In Progress',
        priority: 'High',
        assignee: 'Mateo_App',
        tag: 'Offline',
      },
      {
        id: 302,
        title: 'Design Dark Mode campus schedule widget',
        desc: 'Support dynamic lock-screen notifications for upcoming sprint meetings.',
        domain: 'App Dev',
        status: 'To Do',
        priority: 'Medium',
        assignee: 'Mateo_App',
        tag: 'UI Design',
      },
    ],
  },
  {
    id: 'proj_4',
    title: 'Autonomous ESP32 Telemetry Mesh',
    domain: 'IoT & Hardware',
    desc: 'Decentralized sensor network streaming environmental telemetry over MQTT with automated fault alerts.',
    techStack: ['C++', 'FreeRTOS', 'MQTT', 'Node.js'],
    isOwner: false,
    isJoined: false,
    ownerName: 'Aisha_IoT',
    squad: [
      { name: 'Aisha_IoT', role: 'Hardware Lead', avatar: 'AI', isLead: true },
    ],
    openRoles: ['Embedded C++ Dev', 'MQTT Backend Engineer'],
    tasks: [
      {
        id: 401,
        title: 'Flash Wi-Fi reconnect loop on ESP32 boards',
        desc: 'Ensure automatic reconnection with exponential backoff on router drop.',
        domain: 'IoT & Hardware',
        status: 'To Do',
        priority: 'High',
        assignee: 'Aisha_IoT',
        tag: 'Firmware',
      },
    ],
  },
  {
    id: 'proj_5',
    title: 'Zero-Knowledge Cloud Identity Vault',
    domain: 'Cybersecurity',
    desc: 'Decentralized authorization layer preventing cloud storage credential leaks with automated cryptographic proofs.',
    techStack: ['Rust', 'WebAssembly', 'Docker', 'PostgreSQL'],
    isOwner: false,
    isJoined: false,
    ownerName: 'Marcus_Sec',
    squad: [
      { name: 'Marcus_Sec', role: 'Security Architect', avatar: 'MS', isLead: true },
      { name: 'David_Z', role: 'Cryptographer', avatar: 'DZ' },
    ],
    openRoles: ['Rust Backend Engineer', 'DevSecOps Specialist'],
    tasks: [
      {
        id: 501,
        title: 'Run automated SAIF policy audit on bucket ACLs',
        desc: 'Check CORS headers and identity federation rules.',
        domain: 'Cybersecurity',
        status: 'In Progress',
        priority: 'High',
        assignee: 'Marcus_Sec',
        tag: 'Audit',
      },
    ],
  },
];

const Tasks = () => {
  // Projects State persisted in LocalStorage
  const [projects, setProjects] = useState(() => {
    try {
      const stored = localStorage.getItem('codehub_projects_data');
      return stored ? JSON.parse(stored) : defaultProjects;
    } catch {
      return defaultProjects;
    }
  });

  // Current Active Project
  const [activeProjectId, setActiveProjectId] = useState(() => {
    const joined = defaultProjects.find((p) => p.isJoined || p.isOwner);
    return joined ? joined.id : defaultProjects[0].id;
  });

  // Workspace View Mode: 'kanban' | 'findmate' | 'my_projects'
  const [activeTab, setActiveTab] = useState('kanban');

  // Filters & Search
  const [selectedDomain, setSelectedDomain] = useState('All Domains');
  const [selectedPriority, setSelectedPriority] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('board'); // 'board' | 'list'
  const [showProjectSelector, setShowProjectSelector] = useState(false);

  // Modals
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showCreateProjectModal, setShowCreateProjectModal] = useState(false);

  // New Task Form
  const [newTask, setNewTask] = useState({
    title: '',
    desc: '',
    status: 'To Do',
    priority: 'Medium',
    assignee: 'You',
    tag: 'Feature',
  });

  // New Project Form
  const [newProject, setNewProject] = useState({
    title: '',
    domain: 'Web Development',
    desc: '',
    techStack: '',
    openRoles: '',
  });

  // Save projects to localStorage on update
  useEffect(() => {
    try {
      localStorage.setItem('codehub_projects_data', JSON.stringify(projects));
    } catch {
      // ignore
    }
  }, [projects]);

  // Current Project Reference
  const currentProject =
    projects.find((p) => p.id === activeProjectId) || projects[0];

  // User's Joined or Owned Projects
  const myProjects = projects.filter((p) => p.isJoined || p.isOwner);

  // Projects listed in FINDMATE
  const findmateProjects = projects.filter((p) => {
    const matchesDomain =
      selectedDomain === 'All Domains' || p.domain === selectedDomain;

    const matchesSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.openRoles.some((r) => r.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesDomain && matchesSearch;
  });

  // Filter Tasks for Active Project
  const projectTasks = currentProject?.tasks || [];
  const filteredTasks = projectTasks.filter((t) => {
    const matchesPriority =
      selectedPriority === 'All' || t.priority === selectedPriority;

    const matchesSearch =
      !searchQuery ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.assignee.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tag.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesPriority && matchesSearch;
  });

  // Move Task Across Kanban Lanes
  const moveTask = (taskId, newStatus) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id === activeProjectId) {
          return {
            ...proj,
            tasks: proj.tasks.map((t) =>
              t.id === taskId ? { ...t, status: newStatus } : t
            ),
          };
        }
        return proj;
      })
    );
    toast.success(`Task moved to ${newStatus}`);
  };

  // Delete Task
  const deleteTask = (taskId) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id === activeProjectId) {
          return {
            ...proj,
            tasks: proj.tasks.filter((t) => t.id !== taskId),
          };
        }
        return proj;
      })
    );
    toast.info('Task removed');
  };

  // Add Task to Active Project
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) {
      toast.error('Task title is required.');
      return;
    }

    const created = {
      id: Date.now(),
      title: newTask.title.trim(),
      desc: newTask.desc.trim() || 'No description provided.',
      domain: currentProject.domain,
      status: newTask.status,
      priority: newTask.priority,
      assignee: newTask.assignee || 'You',
      tag: newTask.tag || 'Sprint',
    };

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id === activeProjectId) {
          return {
            ...proj,
            tasks: [created, ...proj.tasks],
          };
        }
        return proj;
      })
    );

    setShowAddTaskModal(false);
    setNewTask({
      title: '',
      desc: '',
      status: 'To Do',
      priority: 'Medium',
      assignee: 'You',
      tag: 'Feature',
    });
    toast.success(`Task added to ${currentProject.title}!`);
  };

  // Join Squad in FINDMATE
  const handleJoinSquad = (projectId) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id === projectId) {
          const alreadyInSquad = proj.squad.some((s) => s.name === 'You');
          const updatedSquad = alreadyInSquad
            ? proj.squad
            : [...proj.squad, { name: 'You', role: 'Collaborator', avatar: 'ME' }];

          return {
            ...proj,
            isJoined: true,
            squad: updatedSquad,
          };
        }
        return proj;
      })
    );

    const target = projects.find((p) => p.id === projectId);
    toast.success(`Joined ${target?.title || 'Project'}! Kanban workspace unlocked.`);
  };

  // Create New Project
  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!newProject.title.trim() || !newProject.desc.trim()) {
      toast.error('Project title and description are required.');
      return;
    }

    const stacks = newProject.techStack
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const roles = newProject.openRoles
      .split(',')
      .map((r) => r.trim())
      .filter(Boolean);

    const newId = `proj_${Date.now()}`;
    const createdProject = {
      id: newId,
      title: newProject.title.trim(),
      domain: newProject.domain,
      desc: newProject.desc.trim(),
      techStack: stacks.length > 0 ? stacks : ['Fullstack', 'Git'],
      isOwner: true,
      isJoined: true,
      ownerName: 'You (Lead)',
      squad: [{ name: 'You', role: 'Project Lead', avatar: 'ME', isLead: true }],
      openRoles: roles.length > 0 ? roles : ['Frontend Dev', 'Backend Dev'],
      tasks: [
        {
          id: Date.now() + 1,
          title: 'Project Architecture & Setup',
          desc: 'Initialize repository, workspace dependencies, and setup sprint goals.',
          domain: newProject.domain,
          status: 'To Do',
          priority: 'High',
          assignee: 'You',
          tag: 'Scaffolding',
        },
      ],
    };

    setProjects([createdProject, ...projects]);
    setActiveProjectId(newId);
    setActiveTab('kanban');
    setShowCreateProjectModal(false);
    setNewProject({
      title: '',
      domain: 'Web Development',
      desc: '',
      techStack: '',
      openRoles: '',
    });
    toast.success('New project created! Switched to your new Kanban board.');
  };

  // Metrics
  const totalTasks = projectTasks.length;
  const completedTasks = projectTasks.filter((t) => t.status === 'Done').length;
  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-6 font-sans">
      {/* ─────────────────────────────────────────────
         1. TOP WORKSPACE NAVIGATION & PROJECT SWITCHER BAR
      ───────────────────────────────────────────── */}
      <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-4 sm:p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Left: Project Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProjectSelector(!showProjectSelector)}
            className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-gray-50 dark:bg-neutral-800/80 border border-gray-200 dark:border-neutral-700 hover:border-gray-400 dark:hover:border-neutral-500 transition cursor-pointer text-left"
          >
            <div className="w-8 h-8 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0">
              <FolderGit2 className="w-4 h-4" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-gray-500 uppercase">
                  ACTIVE PROJECT
                </span>
                <span className="text-[10px] font-mono px-2 py-0.2 rounded-full bg-neutral-200 dark:bg-neutral-700 text-gray-800 dark:text-gray-200 font-semibold">
                  {currentProject?.domain}
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-black font-tagline text-gray-900 dark:text-white leading-none mt-0.5 flex items-center gap-1.5">
                <span>{currentProject?.title}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </h2>
            </div>
          </button>

          {/* Project Switcher Dropdown Menu */}
          {showProjectSelector && (
            <div className="absolute top-full left-0 mt-2 w-80 sm:w-96 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-2xl p-2 shadow-2xl z-40 space-y-1">
              <div className="px-3 py-2 text-[10px] font-mono font-extrabold uppercase text-gray-400 tracking-wider">
                YOUR PROJECTS & SQUADS ({myProjects.length})
              </div>

              {myProjects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setActiveProjectId(p.id);
                    setShowProjectSelector(false);
                    toast.info(`Switched to ${p.title}`);
                  }}
                  className={`w-full text-left p-3 rounded-xl transition cursor-pointer flex items-center justify-between ${
                    p.id === activeProjectId
                      ? 'bg-black text-white dark:bg-white dark:text-black'
                      : 'hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-800 dark:text-gray-200'
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="font-bold text-xs font-tagline">{p.title}</p>
                    <p className="text-[10px] opacity-75 font-mono">
                      {p.domain} • {p.squad.length} members
                    </p>
                  </div>
                  {p.id === activeProjectId && (
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                </button>
              ))}

              <div className="pt-2 border-t border-gray-100 dark:border-neutral-800">
                <button
                  onClick={() => {
                    setShowProjectSelector(false);
                    setShowCreateProjectModal(true);
                  }}
                  className="w-full text-left px-3 py-2 text-xs font-bold text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white flex items-center gap-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create New Project</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Center: Module View Tabs */}
        <div className="flex items-center bg-gray-100 dark:bg-neutral-800 p-1.5 rounded-2xl text-xs font-bold gap-1 w-full md:w-auto overflow-x-auto">
          <button
            onClick={() => setActiveTab('kanban')}
            className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'kanban'
                ? 'bg-white dark:bg-black text-black dark:text-white shadow-xs'
                : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <Kanban className="w-4 h-4" />
            <span>Sprint Kanban</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-neutral-200 dark:bg-neutral-700">
              {projectTasks.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('findmate')}
            className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'findmate'
                ? 'bg-white dark:bg-black text-black dark:text-white shadow-xs'
                : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>FINDMATE Hub</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold">
              Recruiting
            </span>
          </button>

          <button
            onClick={() => setActiveTab('my_projects')}
            className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'my_projects'
                ? 'bg-white dark:bg-black text-black dark:text-white shadow-xs'
                : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>All Projects</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-neutral-200 dark:bg-neutral-700">
              {myProjects.length}
            </span>
          </button>
        </div>

        {/* Right: Primary Actions */}
        <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
          <button
            onClick={() => setShowCreateProjectModal(true)}
            className="px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-neutral-700 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition cursor-pointer flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Project</span>
          </button>

          {activeTab === 'kanban' && (
            <button
              onClick={() => setShowAddTaskModal(true)}
              className="px-5 py-2.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black text-xs font-extrabold shadow-sm hover:opacity-90 transition cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Task</span>
            </button>
          )}
        </div>
      </div>

      {/* ─────────────────────────────────────────────
         2. TAB 1: SPRINT KANBAN WORKSPACE (FULL WIDTH)
      ───────────────────────────────────────────── */}
      {activeTab === 'kanban' && (
        <div className="space-y-6">
          {/* Project Details Banner */}
          <div className="bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
                <span className="font-bold text-gray-900 dark:text-white">
                  Sprint Backlog
                </span>
                <span>•</span>
                <span>Led by {currentProject?.ownerName}</span>
                <span>•</span>
                <span>{currentProject?.domain}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black font-tagline text-gray-900 dark:text-white leading-snug">
                {currentProject?.title}
              </h1>

              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed font-sans">
                {currentProject?.desc}
              </p>

              {/* Tech Stack Chips */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {currentProject?.techStack?.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-md bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 text-gray-700 dark:text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Squad Roster & Velocity Card */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 w-full lg:w-72 bg-white dark:bg-neutral-950 p-4 rounded-2xl border border-gray-200 dark:border-neutral-800 shrink-0">
              {/* Squad Members */}
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono font-bold text-gray-500 mb-2">
                  <span>SQUAD ({currentProject?.squad?.length || 0})</span>
                  <button
                    onClick={() => setActiveTab('findmate')}
                    className="text-emerald-500 hover:underline flex items-center gap-0.5 text-[10px]"
                  >
                    <UserPlus className="w-3 h-3" /> Findmate
                  </button>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {currentProject?.squad?.map((m, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1 px-2 py-1 rounded-lg bg-gray-100 dark:bg-neutral-800 text-[11px] font-mono"
                      title={`${m.name} - ${m.role}`}
                    >
                      <span className="w-3.5 h-3.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-[8px] flex items-center justify-center font-bold">
                        {m.avatar}
                      </span>
                      <span className="text-gray-800 dark:text-gray-200 font-semibold">
                        {m.name}
                      </span>
                      {m.isLead && <Award className="w-2.5 h-2.5 text-amber-500" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress */}
              <div className="pt-2 border-t border-gray-100 dark:border-neutral-800">
                <div className="flex items-center justify-between text-xs font-mono font-bold mb-1.5">
                  <span className="text-gray-500">Sprint Progress</span>
                  <span className="text-black dark:text-white">{completionRate}%</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-neutral-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-black dark:bg-white h-full rounded-full transition-all duration-500"
                    style={{ width: `${completionRate}%` }}
                  />
                </div>
                <p className="text-[10px] font-mono text-gray-400 mt-1 text-right">
                  {completedTasks} of {totalTasks} tasks done
                </p>
              </div>
            </div>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 p-3.5 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Priority Filter */}
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-neutral-800 p-1 rounded-xl text-xs font-bold w-full sm:w-auto overflow-x-auto">
              {['All', 'High', 'Medium', 'Low'].map((prio) => (
                <button
                  key={prio}
                  onClick={() => setSelectedPriority(prio)}
                  className={`px-3 py-1.5 rounded-lg transition cursor-pointer text-xs ${
                    selectedPriority === prio
                      ? 'bg-white dark:bg-black text-black dark:text-white shadow-xs'
                      : 'text-gray-500 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {prio}
                </button>
              ))}
            </div>

            {/* Search Input & View Toggle */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter tasks, tags, assignees..."
                  className="w-full bg-gray-100 dark:bg-neutral-800 border-none rounded-xl text-xs text-gray-900 dark:text-white placeholder-gray-400 pl-8 pr-3 py-2 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
                />
              </div>

              <div className="flex items-center bg-gray-100 dark:bg-neutral-800 p-1 rounded-xl shrink-0">
                <button
                  onClick={() => setViewMode('board')}
                  className={`p-1.5 rounded-lg transition cursor-pointer ${
                    viewMode === 'board'
                      ? 'bg-white dark:bg-black text-black dark:text-white shadow-xs'
                      : 'text-gray-400 hover:text-black dark:hover:text-white'
                  }`}
                  title="Kanban Board View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-white dark:bg-black text-black dark:text-white shadow-xs'
                      : 'text-gray-400 hover:text-black dark:hover:text-white'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Full Width 4-Column Kanban Board */}
          {filteredTasks.length === 0 && searchQuery ? (
            <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-16 text-center space-y-4 shadow-sm">
              <Sparkles className="w-10 h-10 mx-auto text-gray-400" />
              <h3 className="text-lg font-bold font-tagline text-gray-900 dark:text-white">
                No Matching Tasks in This Project
              </h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                No tasks match your current priority filter or search query.
              </p>
            </div>
          ) : viewMode === 'list' ? (
            /* Table/List View */
            <div className="space-y-3">
              {filteredTasks.map((t) => (
                <div
                  key={t.id}
                  className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-2xl p-4 shadow-sm hover:border-gray-400 dark:hover:border-neutral-700 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-extrabold px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-neutral-700">
                        {t.status}
                      </span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                          t.priority === 'High'
                            ? 'bg-rose-500/10 text-rose-500'
                            : t.priority === 'Medium'
                            ? 'bg-amber-500/10 text-amber-500'
                            : 'bg-blue-500/10 text-blue-500'
                        }`}
                      >
                        {t.priority} Priority
                      </span>
                      <span className="text-xs font-mono text-gray-400">
                        #{t.tag}
                      </span>
                    </div>

                    <h4 className="font-bold text-gray-900 dark:text-white text-base font-tagline">
                      {t.title}
                    </h4>

                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-sans">
                      {t.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                    <span className="text-xs font-mono font-semibold text-gray-500">
                      @{t.assignee}
                    </span>

                    <div className="flex items-center gap-1 bg-gray-100 dark:bg-neutral-800 p-1 rounded-xl">
                      {columns
                        .filter((c) => c !== t.status)
                        .map((targetCol) => (
                          <button
                            key={targetCol}
                            onClick={() => moveTask(t.id, targetCol)}
                            className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold text-gray-600 dark:text-gray-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition cursor-pointer"
                          >
                            → {targetCol}
                          </button>
                        ))}
                    </div>

                    <button
                      onClick={() => deleteTask(t.id)}
                      className="p-2 text-gray-400 hover:text-rose-500 transition cursor-pointer"
                      title="Delete Task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* 4-Column Spacious Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {columns.map((col) => {
                const colTasks = filteredTasks.filter((t) => t.status === col);
                return (
                  <div
                    key={col}
                    className="bg-gray-50/80 dark:bg-neutral-900/80 border border-gray-200 dark:border-neutral-800 rounded-3xl p-4 shadow-sm flex flex-col justify-between space-y-4 min-h-[560px]"
                  >
                    <div>
                      {/* Column Header */}
                      <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-200 dark:border-neutral-800 font-mono">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              col === 'To Do'
                                ? 'bg-blue-500'
                                : col === 'In Progress'
                                ? 'bg-amber-500'
                                : col === 'Review'
                                ? 'bg-purple-500'
                                : 'bg-emerald-500'
                            }`}
                          />
                          <h3 className="font-extrabold text-xs uppercase tracking-wider text-gray-900 dark:text-white">
                            {col}
                          </h3>
                        </div>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 text-gray-600 dark:text-gray-300">
                          {colTasks.length}
                        </span>
                      </div>

                      {/* Task Cards */}
                      <div className="space-y-3">
                        {colTasks.length === 0 ? (
                          <div className="py-14 text-center text-xs text-gray-400 font-mono border border-dashed border-gray-200 dark:border-neutral-800 rounded-2xl">
                            No tasks in {col}
                          </div>
                        ) : (
                          colTasks.map((t) => (
                            <motion.div
                              layout
                              key={t.id}
                              whileHover={{ y: -3 }}
                              transition={{ duration: 0.2 }}
                              className="bg-white dark:bg-neutral-950 p-4 rounded-2xl border border-gray-200 dark:border-neutral-800 shadow-xs hover:border-gray-400 dark:hover:border-neutral-700 transition space-y-2.5 group"
                            >
                              <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                                <span
                                  className={`px-2 py-0.5 rounded ${
                                    t.priority === 'High'
                                      ? 'bg-rose-500/10 text-rose-500'
                                      : t.priority === 'Medium'
                                      ? 'bg-amber-500/10 text-amber-500'
                                      : 'bg-blue-500/10 text-blue-500'
                                  }`}
                                >
                                  {t.priority}
                                </span>
                                <span className="text-gray-400 font-mono">
                                  #{t.tag}
                                </span>
                              </div>

                              <h4 className="font-bold text-gray-900 dark:text-white text-xs sm:text-sm leading-snug font-tagline">
                                {t.title}
                              </h4>

                              <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed font-sans">
                                {t.desc}
                              </p>

                              <div className="pt-2 border-t border-gray-100 dark:border-neutral-850 flex items-center justify-between text-[11px] font-mono text-gray-500">
                                <span className="font-semibold text-gray-800 dark:text-gray-200">
                                  @{t.assignee}
                                </span>
                                <button
                                  onClick={() => deleteTask(t.id)}
                                  className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-rose-500 transition cursor-pointer p-1"
                                  title="Delete Task"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              {/* Lane Stepper Buttons */}
                              <div className="pt-2 border-t border-gray-100 dark:border-neutral-800 flex flex-wrap gap-1">
                                {columns
                                  .filter((c) => c !== col)
                                  .map((targetCol) => (
                                    <button
                                      key={targetCol}
                                      onClick={() => moveTask(t.id, targetCol)}
                                      className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-neutral-800 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-[9px] font-mono font-bold transition cursor-pointer text-gray-600 dark:text-gray-300"
                                    >
                                      → {targetCol}
                                    </button>
                                  ))}
                              </div>
                            </motion.div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Quick Add to Column */}
                    <button
                      onClick={() => {
                        setNewTask((prev) => ({ ...prev, status: col }));
                        setShowAddTaskModal(true);
                      }}
                      className="w-full py-2.5 rounded-2xl border border-dashed border-gray-300 dark:border-neutral-800 text-gray-500 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white text-xs font-mono font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to {col}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ─────────────────────────────────────────────
         3. TAB 2: FINDMATE HUB (Squad Discovery)
      ───────────────────────────────────────────── */}
      {activeTab === 'findmate' && (
        <div className="space-y-6">
          {/* Hero Bar */}
          <div className="bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 uppercase">
                  FINDMATE SQUAD ENGINE
                </span>
                <span className="text-xs text-gray-400 font-mono">
                  {findmateProjects.length} Projects Recruiting
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black font-tagline text-gray-900 dark:text-white">
                Find Squadmates & Join Active Projects
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-2xl font-medium">
                Browse student projects looking for developers, join open roles with one click, and collaborate on shared sprint Kanban boards.
              </p>
            </div>

            <button
              onClick={() => setShowCreateProjectModal(true)}
              className="bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs px-5 py-3 rounded-2xl shadow-sm flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Post Your Project</span>
            </button>
          </div>

          {/* Domain Filter Pills & Search */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 no-scrollbar">
              {domains.map((dom) => (
                <button
                  key={dom}
                  onClick={() => setSelectedDomain(dom)}
                  className={`px-4 py-2 rounded-full text-xs font-tagline font-bold transition cursor-pointer shrink-0 border ${
                    selectedDomain === dom
                      ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-xs'
                      : 'bg-white dark:bg-neutral-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-neutral-800 hover:border-gray-400'
                  }`}
                >
                  {dom}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tech stack or roles..."
                className="w-full bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-full pl-9 pr-4 py-2 text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
              />
            </div>
          </div>

          {/* Projects Discovery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {findmateProjects.map((proj) => {
              const isInSquad = proj.isJoined || proj.isOwner;
              const isCurrent = activeProjectId === proj.id;

              return (
                <motion.div
                  layout
                  key={proj.id}
                  whileHover={{ y: -4 }}
                  className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 shadow-sm hover:border-gray-400 dark:hover:border-neutral-700 transition flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-extrabold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-neutral-700">
                        {proj.domain}
                      </span>

                      {isInSquad ? (
                        <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 flex items-center gap-1">
                          <Check className="w-3 h-3" /> Squad Member
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/30">
                          Recruiting ({proj.openRoles.length} Roles)
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-extrabold font-tagline text-gray-900 dark:text-white leading-snug">
                      {proj.title}
                    </h3>

                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-sans line-clamp-3">
                      {proj.desc}
                    </p>

                    {/* Tech Stack Chips */}
                    <div className="flex items-center gap-1.5 flex-wrap pt-1">
                      {proj.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-gray-600 dark:text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Open Roles Required */}
                    <div className="pt-3 border-t border-gray-100 dark:border-neutral-800">
                      <span className="text-[10px] font-mono font-bold text-gray-400 block mb-2">
                        OPEN ROLES:
                      </span>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {proj.openRoles.map((role, rIdx) => (
                          <span
                            key={rIdx}
                            className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-gray-50 dark:bg-neutral-800/80 border border-gray-200 dark:border-neutral-700 text-gray-800 dark:text-gray-200 flex items-center gap-1"
                          >
                            <Briefcase className="w-3 h-3 text-gray-400" />
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Squad Members */}
                    <div className="pt-2">
                      <span className="text-[10px] font-mono font-bold text-gray-400 block mb-1.5">
                        SQUAD ROSTER ({proj.squad.length}):
                      </span>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {proj.squad.map((member, mIdx) => (
                          <span
                            key={mIdx}
                            className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 flex items-center gap-1"
                          >
                            <span className="w-3.5 h-3.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-[8px] flex items-center justify-center font-bold">
                              {member.avatar}
                            </span>
                            <span>{member.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="pt-4 border-t border-gray-100 dark:border-neutral-800 flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-500">
                      {proj.tasks?.length || 0} tasks
                    </span>

                    {isInSquad ? (
                      <button
                        onClick={() => {
                          setActiveProjectId(proj.id);
                          setActiveTab('kanban');
                          toast.info(`Switched to ${proj.title} Kanban board`);
                        }}
                        className={`px-4 py-2 rounded-2xl text-xs font-bold font-tagline transition cursor-pointer flex items-center gap-1.5 ${
                          isCurrent
                            ? 'bg-black text-white dark:bg-white dark:text-black'
                            : 'bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black'
                        }`}
                      >
                        <span>Open Kanban</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleJoinSquad(proj.id)}
                        className="px-5 py-2.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs hover:opacity-90 transition cursor-pointer flex items-center gap-1.5 shadow-sm"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Join Squad</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────
         4. TAB 3: ALL MY PROJECTS
      ───────────────────────────────────────────── */}
      {activeTab === 'my_projects' && (
        <div className="space-y-6">
          <div className="bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-black font-tagline text-gray-900 dark:text-white">
                My Projects & Squads
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                You are currently part of {myProjects.length} active project workspaces. Click any project to open its Kanban board.
              </p>
            </div>

            <button
              onClick={() => setShowCreateProjectModal(true)}
              className="bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs px-5 py-3 rounded-2xl shadow-sm flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create Project</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myProjects.map((proj) => {
              const isCurrent = activeProjectId === proj.id;
              const completed = proj.tasks.filter((t) => t.status === 'Done').length;
              const rate =
                proj.tasks.length > 0
                  ? Math.round((completed / proj.tasks.length) * 100)
                  : 0;

              return (
                <div
                  key={proj.id}
                  className={`bg-white dark:bg-neutral-900 border rounded-3xl p-6 shadow-sm transition space-y-4 ${
                    isCurrent
                      ? 'border-black dark:border-white shadow-md'
                      : 'border-gray-200 dark:border-neutral-800 hover:border-gray-400 dark:hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-extrabold px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300">
                      {proj.domain}
                    </span>
                    {proj.isOwner && (
                      <span className="text-[10px] font-mono font-bold text-amber-500">
                        Project Owner
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold font-tagline text-gray-900 dark:text-white">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                    {proj.desc}
                  </p>

                  {/* Progress */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono font-bold mb-1">
                      <span className="text-gray-500">Sprint Completion</span>
                      <span>{rate}%</span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-neutral-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-black dark:bg-white h-full rounded-full transition-all"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-100 dark:border-neutral-800 flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-500">
                      {proj.squad.length} Squadmates • {proj.tasks.length} Tasks
                    </span>

                    <button
                      onClick={() => {
                        setActiveProjectId(proj.id);
                        setActiveTab('kanban');
                        toast.info(`Switched to ${proj.title}`);
                      }}
                      className={`px-4 py-2 rounded-2xl text-xs font-bold font-tagline transition cursor-pointer flex items-center gap-1.5 ${
                        isCurrent
                          ? 'bg-black text-white dark:bg-white dark:text-black'
                          : 'bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black'
                      }`}
                    >
                      <span>{isCurrent ? 'Active Board' : 'Open Kanban'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────
         MODAL: ADD TASK TO CURRENT PROJECT
      ───────────────────────────────────────────── */}
      <AnimatePresence>
        {showAddTaskModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-neutral-800">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Kanban className="w-4 h-4 text-black dark:text-white" />
                    <h3 className="text-lg font-black text-gray-900 dark:text-white font-tagline">
                      Add Task
                    </h3>
                  </div>
                  <p className="text-xs text-gray-500 font-mono">
                    Adding to: {currentProject?.title}
                  </p>
                </div>
                <button
                  onClick={() => setShowAddTaskModal(false)}
                  className="p-1.5 rounded-full text-gray-400 hover:text-black dark:hover:text-white transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddTask} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                    Task Title *
                  </label>
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    placeholder="e.g. Implement real-time WebSocket sync"
                    className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-4 py-3 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                    Description
                  </label>
                  <textarea
                    value={newTask.desc}
                    onChange={(e) => setNewTask({ ...newTask, desc: e.target.value })}
                    placeholder="Acceptance criteria or implementation details..."
                    rows={3}
                    className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-4 py-3 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                      Sprint Lane
                    </label>
                    <select
                      value={newTask.status}
                      onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
                      className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-3 py-2.5 text-xs text-gray-900 dark:text-white focus:outline-none"
                    >
                      {columns.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                      Priority
                    </label>
                    <select
                      value={newTask.priority}
                      onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                      className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-3 py-2.5 text-xs text-gray-900 dark:text-white focus:outline-none"
                    >
                      {['Low', 'Medium', 'High'].map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                      Assign To Squadmate
                    </label>
                    <select
                      value={newTask.assignee}
                      onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                      className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-3 py-2.5 text-xs text-gray-900 dark:text-white focus:outline-none"
                    >
                      {currentProject?.squad?.map((m) => (
                        <option key={m.name} value={m.name}>
                          {m.name} ({m.role})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                      Tag / Category
                    </label>
                    <input
                      type="text"
                      value={newTask.tag}
                      onChange={(e) => setNewTask({ ...newTask, tag: e.target.value })}
                      placeholder="e.g. Backend"
                      className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-3 py-2.5 text-xs text-gray-900 dark:text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-gray-100 dark:border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setShowAddTaskModal(false)}
                    className="px-5 py-2.5 rounded-2xl border border-gray-200 dark:border-neutral-700 font-bold text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs hover:opacity-90 transition cursor-pointer shadow-sm flex items-center gap-1.5"
                  >
                    <span>Save Task</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────
         MODAL: CREATE NEW PROJECT & POST TO FINDMATE
      ───────────────────────────────────────────── */}
      <AnimatePresence>
        {showCreateProjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-neutral-800">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <FolderGit2 className="w-4 h-4 text-black dark:text-white" />
                    <h3 className="text-lg font-black text-gray-900 dark:text-white font-tagline">
                      Create Project & Recruit
                    </h3>
                  </div>
                  <p className="text-xs text-gray-500 font-mono">
                    Initializes a project Kanban board and lists in FINDMATE
                  </p>
                </div>
                <button
                  onClick={() => setShowCreateProjectModal(false)}
                  className="p-1.5 rounded-full text-gray-400 hover:text-black dark:hover:text-white transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateProject} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    placeholder="e.g. Distributed Database Cache in Rust"
                    className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-4 py-3 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                    Domain Track
                  </label>
                  <select
                    value={newProject.domain}
                    onChange={(e) => setNewProject({ ...newProject, domain: e.target.value })}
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
                    Project Summary & Goals *
                  </label>
                  <textarea
                    value={newProject.desc}
                    onChange={(e) => setNewProject({ ...newProject, desc: e.target.value })}
                    placeholder="What is the project about? What are you building?"
                    rows={3}
                    className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-4 py-3 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                    Tech Stack (comma separated)
                  </label>
                  <input
                    type="text"
                    value={newProject.techStack}
                    onChange={(e) => setNewProject({ ...newProject, techStack: e.target.value })}
                    placeholder="e.g. Rust, Tokio, Docker, Redis"
                    className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-4 py-3 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-900 dark:text-white mb-1.5 font-tagline">
                    Open Roles for FINDMATE (comma separated)
                  </label>
                  <input
                    type="text"
                    value={newProject.openRoles}
                    onChange={(e) => setNewProject({ ...newProject, openRoles: e.target.value })}
                    placeholder="e.g. Systems Engineer, Protocol Lead"
                    className="w-full bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl px-4 py-3 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white transition"
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-gray-100 dark:border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setShowCreateProjectModal(false)}
                    className="px-5 py-2.5 rounded-2xl border border-gray-200 dark:border-neutral-700 font-bold text-xs text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs hover:opacity-90 transition cursor-pointer shadow-sm flex items-center gap-1.5"
                  >
                    <span>Launch & Post</span>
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

export default Tasks;
