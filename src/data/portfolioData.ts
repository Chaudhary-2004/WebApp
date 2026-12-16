import type {
  AchievementItem,
  CertificationItem,
  EducationEntry,
  Project,
  SkillGroup,
} from '../types';

const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}assets/${path}`;

export const PROFILE = {
  name: 'Shashwat Chaudhary',
  initials: 'SC',
  roleLabel: 'Software Engineer · Computer Science',
  availability: 'Open to SDE opportunities',
  location: 'Kharagpur, West Bengal, India',
  heroHeadline: 'Engineering intelligent systems. Building software that scales.',
  heroIntro:
    'Computer Science postgraduate at IIT Kharagpur (M.Tech CSE) and VIT Vellore alumnus (B.Tech CSE, 9.07 CGPA). Focused on systems programming, operating systems, reinforcement learning, machine learning, and scalable distributed software.',
  aboutSummary:
    'My work spans low-level POSIX and X11 systems programming in C to deep attention models for battery health forecasting and reinforcement learning simulators for hospital scheduling. I approach engineering from first principles—understanding process lifecycles, data structures, mathematical formulations, and evaluation rigor before shipping clean software.',
  personalNote:
    'Outside of compilers, kernels, and model training runs, I spend time swimming, playing badminton, staying consistent with fitness, and talking with people across disciplines.',
  personalInterests: ['Swimming', 'Badminton', 'Fitness', 'Connecting with people'],
  technicalInterests: [
    'Operating Systems',
    'Data Structures and Algorithms',
    'Distributed Systems',
    'Machine Learning',
    'Reinforcement Learning',
    'Cloud Computing',
    'Backend Engineering',
    'Software Engineering',
  ],
  phone: '+91 7011770955',
  email: '', // Pending explicit confirmation from user's resume
  emailPlaceholder: 'Email address pending confirmation',
  linkedinUrl: 'https://www.linkedin.com/in/shashwatchaudhary2004/',
  linkedinDisplay: 'linkedin.com/in/shashwatchaudhary2004',
  githubUrl: 'https://github.com/Chaudhary-2004',
  githubDisplay: 'github.com/Chaudhary-2004',
  resumeFilename: 'Shashwat_Chaudhary_Resume.pdf',
  resumeLastUpdated: 'December 2026',
};

export const EDUCATION: EducationEntry[] = [
  {
    institution: 'Indian Institute of Technology Kharagpur',
    shortCode: 'IIT KGP',
    degree: 'M.Tech in Computer Science and Engineering',
    period: '2026 – Present',
    detail: 'Postgraduate Studies',
    location: 'Kharagpur, India',
    highlights: [
      'Advancing depth across systems programming, operating systems, distributed computing, and applied machine learning.',
      'Building research-grade and systems-focused software projects targeting production SDE roles.',
    ],
  },
  {
    institution: 'Vellore Institute of Technology, Vellore',
    shortCode: 'VIT',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2022 – 2026',
    detail: 'CGPA: 9.07',
    location: 'Vellore, India',
    highlights: [
      'Graduated with strong foundations across algorithms, operating systems, databases, networks, and AI/ML.',
      'Published patent application (No. 202641073777) for battery State of Health and Remaining Useful Life prediction.',
    ],
  },
];

export const COURSEWORK: string[] = [
  'Data Structures and Algorithms',
  'Operating Systems',
  'Database Management Systems',
  'Machine Learning',
  'Artificial Intelligence',
  'Computer Networks',
  'Software Engineering',
  'Cloud Computing',
  'Probability and Statistics',
  'Linear Algebra',
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Patent Published — Application No. 202641073777',
    context: 'IP India · Battery SOH & RUL Prediction',
    description:
      'Published patent application covering Temporal Deep Attention Network (TDAN) and machine learning modeling for battery State of Health and Remaining Useful Life prediction. Verifiable via the official IP India public search portal.',
  },
  {
    title: 'Ambient Intelligence Hackathon',
    context: 'Hackathon Participation',
    description:
      'Built an Agentic AI chatbot for a hospital scheduling system designed to coordinate triage queries and scheduling workflows.',
  },
  {
    title: "Churn'26 Hackathon — Qualified for Round 2",
    context: 'Competitive ML Hackathon',
    description:
      'Qualified for Round 2 by designing and evaluating predictive modeling pipelines under competitive time constraints.',
  },
  {
    title: 'HackOn With Amazon — Season 5',
    context: 'National Engineering Hackathon',
    description:
      'Participated in HackOn With Amazon Season 5, tackling algorithmic problem solving and scalable engineering design.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    issuerCode: 'AWS',
    verifyUrl: undefined,
    statusNote: 'Verification link pending',
  },
  {
    name: 'Microsoft Azure Data Fundamentals',
    issuer: 'Microsoft',
    issuerCode: 'AZ',
    verifyUrl: undefined,
    statusNote: 'Verification link pending',
  },
  {
    name: 'Oracle Cloud Infrastructure Foundations Associate',
    issuer: 'Oracle',
    issuerCode: 'OCI',
    verifyUrl: undefined,
    statusNote: 'Verification link pending',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    skills: [
      { name: 'C++', projectIds: ['nexus'], note: 'Systems & algorithmic problem solving' },
      { name: 'C', projectIds: ['terminator'] },
      {
        name: 'Python',
        projectIds: ['battery-soh', 'hospital-rl', 'healthcare-ml', 'voice-assistant', 'nexus'],
      },
      { name: 'Java', projectIds: [], note: 'Core CS & OOP coursework' },
      { name: 'JavaScript', projectIds: [], note: 'Web engineering' },
    ],
  },
  {
    category: 'Systems',
    skills: [
      { name: 'Linux', projectIds: ['terminator', 'nexus'] },
      { name: 'POSIX', projectIds: ['terminator'] },
      { name: 'X11', projectIds: ['terminator'] },
      { name: 'Process Management', projectIds: ['terminator', 'nexus'] },
      { name: 'Multithreading', projectIds: ['terminator', 'nexus'] },
      { name: 'IPC', projectIds: ['terminator', 'nexus'] },
      { name: 'Signal Handling', projectIds: ['terminator'] },
    ],
  },
  {
    category: 'Core CS',
    skills: [
      { name: 'DSA', projectIds: ['terminator', 'hospital-rl', 'nexus'] },
      { name: 'Operating Systems', projectIds: ['terminator', 'nexus'] },
      { name: 'DBMS', projectIds: [], note: 'Academic & backend foundations' },
      { name: 'Computer Networks', projectIds: ['nexus'] },
    ],
  },
  {
    category: 'Machine Learning',
    skills: [
      { name: 'PyTorch', projectIds: ['battery-soh', 'hospital-rl'] },
      { name: 'Scikit-learn', projectIds: ['battery-soh', 'healthcare-ml'] },
      { name: 'XGBoost', projectIds: ['battery-soh'] },
      { name: 'Pandas', projectIds: ['battery-soh', 'healthcare-ml'] },
      { name: 'NumPy', projectIds: ['battery-soh', 'hospital-rl', 'healthcare-ml'] },
    ],
  },
  {
    category: 'Reinforcement Learning',
    skills: [
      { name: 'MDP', projectIds: ['hospital-rl'] },
      { name: 'Q-Learning', projectIds: ['hospital-rl'] },
      { name: 'DQN', projectIds: ['hospital-rl'] },
      { name: 'DDQN', projectIds: ['hospital-rl'] },
      { name: 'Simulation Modeling', projectIds: ['hospital-rl'] },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MySQL', projectIds: [], note: 'Relational modeling & SQL' },
      { name: 'MongoDB', projectIds: [], note: 'Document data stores' },
      { name: 'Oracle SQL', projectIds: [], note: 'Query design & indexing' },
    ],
  },
  {
    category: 'Cloud & Tools',
    skills: [
      { name: 'AWS', projectIds: [], note: 'AWS Certified Cloud Practitioner' },
      { name: 'Azure', projectIds: [], note: 'Azure Data Fundamentals' },
      { name: 'Git', projectIds: ['terminator', 'battery-soh', 'hospital-rl', 'voice-assistant', 'nexus'] },
      { name: 'GitHub', projectIds: ['terminator', 'battery-soh', 'hospital-rl', 'voice-assistant', 'nexus'] },
      { name: 'Streamlit', projectIds: ['hospital-rl'] },
      { name: 'Jupyter', projectIds: ['battery-soh', 'healthcare-ml'] },
      { name: 'Anaconda', projectIds: ['battery-soh', 'healthcare-ml'] },
    ],
  },
  {
    category: 'Web Development',
    skills: [
      { name: 'HTML', projectIds: [] },
      { name: 'CSS', projectIds: [] },
      { name: 'React', projectIds: [] },
      { name: 'Bootstrap', projectIds: [] },
      { name: 'D3.js', projectIds: [] },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'terminator',
    slug: 'terminator',
    index: '01',
    title: 'Terminator — Linux Terminal Emulator and Shell',
    shortTitle: 'Terminator',
    subtitle: 'Flagship systems project · Custom X11 graphical terminal & POSIX shell in C',
    category: 'Systems',
    status: 'Completed',
    featured: true,
    featuredRank: 1,
    technologies: ['C', 'Linux', 'X11', 'POSIX', 'IPC', 'Synchronization'],
    summary:
      'Custom Linux graphical terminal emulator and interactive shell written in C using X11 and POSIX system calls—featuring multi-tab rendering, pipelines, I/O redirection, background job control, signal handling, reverse history search, and MultiWatch.',
    overview:
      'Terminator combines a graphical multi-tab X11 terminal interface with a custom POSIX command shell built directly on Linux kernel primitives. Rather than wrapping an existing shell binary, every command goes through a custom tokenizer, parser, pipeline builder, and process execution engine managed with fork(), execvp(), waitpid(), pipe(), dup(), and POSIX signal handlers.',
    screenshots: [assetUrl('projects/terminator-terminal.png')],
    motivation:
      'Standard terminal emulators hide how graphical input events become kernel processes, file descriptor chains, and asynchronous job tables. Building both the X11 frontend and shell runtime from scratch cemented practical mastery of operating-system internals, race-free signal handling, IPC, and low-level memory discipline.',
    githubUrl: 'https://github.com/Chaudhary-2004/shashyTerminal',
    githubCloneUrl: 'https://github.com/Chaudhary-2004/shashyTerminal.git',
    highlights: [
      'Multi-tab graphical interface built directly on X11 event loops',
      'Full command parsing, multi-stage pipelines (|), and I/O redirection (<, >)',
      'Process lifecycle control via fork(), execvp(), waitpid(), pipe(), and dup()',
      'Background execution (&), job control, and POSIX signal forwarding (SIGINT, SIGTSTP, SIGCHLD)',
      'IPC & synchronization patterns using pipes, shared memory, mutexes, and semaphores',
      'Persistent command history, interactive reverse history search, and MultiWatch monitoring',
    ],
    implementationSections: [
      {
        heading: 'X11 Graphical Interface & Multi-Tab State',
        body: 'Each tab maintains an independent terminal buffer, working directory reference, active job state, and scrollback viewport inside the X11 display window. Keypress events are decoded into interactive line-editing commands, tab switch actions, and control sequences without blocking background child processes.',
        points: [
          'Event-driven rendering separating X11 window events from shell stdout/stderr reads',
          'Independent command line buffers, cursor tracking, and output history per tab',
          'Responsive switching between concurrent command sessions in a single graphical window',
        ],
      },
      {
        heading: 'Command Parsing, Pipelines & I/O Redirection',
        body: 'Raw input strings are tokenized with quote and operator awareness into structured pipeline stages. Each stage specifies argv vectors, optional stdin/stdout redirection files, and foreground/background execution flags before kernel descriptors are wired.',
        points: [
          'Multi-stage pipeline wiring chaining N-1 anonymous POSIX pipes across N child processes',
          'File descriptor duplication via dup()/dup2() followed by strict closing of unused pipe ends to prevent EOF hangs',
          'Input (<) and output (>) redirection resolved per command stage before execvp()',
        ],
      },
      {
        heading: 'Process Management, Job Control & Signal Handling',
        body: 'Child commands execute in freshly forked processes coordinated via waitpid() and non-blocking reaping rules so terminated background tasks never linger as zombie processes.',
        points: [
          'Foreground vs. background execution (&) tracking PIDs and process states',
          'SIGINT and SIGTSTP handling to interrupt or suspend active foreground commands without terminating the emulator itself',
          'SIGCHLD reaping loops ensuring clean termination accounting across concurrent jobs',
        ],
      },
      {
        heading: 'IPC, Synchronization, History & MultiWatch',
        body: 'Shared buffers and concurrent output streams use synchronization primitives (mutexes, semaphores) alongside pipes and shared memory where multiple processes run simultaneously. Interactive usability includes history persistence, reverse incremental search, and MultiWatch parallel command output tracking.',
        points: [
          'Command history recording with quick navigation and reverse history search',
          'MultiWatch execution capturing timestamped outputs from multiple commands concurrently',
          'Coordinated buffer access using mutexes and semaphores to avoid interleaved output corruption',
        ],
      },
    ],
    challenges: [
      {
        challenge: 'Preventing hung pipelines when downstream readers exited early or unused pipe descriptors stayed open.',
        decision: 'Enforced strict descriptor hygiene: parent and child close every pipe file descriptor outside their exact read/write endpoint immediately after dup2() and before execvp().',
      },
      {
        challenge: 'Keeping the X11 UI responsive during long-running foreground commands or MultiWatch streams.',
        decision: 'Decoupled blocking process waits from display redraw logic and handled asynchronous child state transitions via non-blocking checks and signal-safe state flags.',
      },
      {
        challenge: 'Avoiding signal handler races and zombie process accumulation during rapid background job execution.',
        decision: 'Kept signal handlers minimal and async-signal-safe, paired with waitpid(-1, &status, WNOHANG) loops to reap every exited child deterministically.',
      },
    ],
    futureWork: [
      'Full ANSI/VT100 escape sequence coverage for rich TUI programs (vim, htop)',
      'PTY (pseudo-terminal) multiplexing upgrades for deeper terminal compatibility',
      'GPU-accelerated glyph caching and configurable color/font profiles',
    ],
    diagramNote: 'Click any subsystem node below to inspect its POSIX calls and responsibility.',
    diagramNodes: [
      {
        id: 'x11',
        label: 'X11 GUI & Tabs',
        sublabel: 'Display · Events · Buffers',
        x: 24,
        y: 36,
        width: 170,
        height: 76,
        layer: 'interface',
        description: 'Handles graphical ShashyTerminal X11 window rendering, font drawing, tab shortcuts (Ctrl+T new, Ctrl+Tab next, Ctrl+W close), and isolated multi-tab scrollback buffers.',
        details: ['XOpenDisplay / XNextEvent loop', 'Ctrl+T New · Ctrl+Tab Next · Ctrl+W Close', 'Dynamic prompt: ShashyTerminal@<cwd>>'],
      },
      {
        id: 'parser',
        label: 'Lexer & Parser',
        sublabel: 'Tokens · AST · Redirection',
        x: 234,
        y: 36,
        width: 170,
        height: 76,
        layer: 'core',
        description: 'Splits input lines into pipeline stages, extracts arguments, validates < / > redirection targets, and flags background & jobs.',
        details: ['Quote-aware tokenization', 'Pipeline stage structuring', 'Built-in command detection'],
      },
      {
        id: 'executor',
        label: 'Shell Executor',
        sublabel: 'Pipelines · MultiWatch',
        x: 444,
        y: 36,
        width: 170,
        height: 76,
        layer: 'core',
        description: 'Orchestrates single commands, chained pipelines, and concurrent MultiWatch command execution across file descriptors.',
        details: ['Anonymous pipe() allocation', 'dup() / dup2() FD redirection', 'Strict unused-FD cleanup'],
      },
      {
        id: 'history',
        label: 'History Engine',
        sublabel: 'Log · Reverse Search',
        x: 24,
        y: 162,
        width: 170,
        height: 72,
        layer: 'output',
        description: 'Stores executed commands for arrow traversal and substring reverse history search across interactive sessions.',
        details: ['Ring/log persistence', 'Incremental substring match', 'Session recall'],
      },
      {
        id: 'posix',
        label: 'POSIX Process Layer',
        sublabel: 'fork · execvp · waitpid',
        x: 234,
        y: 162,
        width: 170,
        height: 72,
        layer: 'runtime',
        description: 'Spawns and manages Linux kernel child processes, enforces foreground waits, and reaps background jobs cleanly.',
        details: ['fork() & execvp()', 'waitpid() with WNOHANG', 'Foreground / background table'],
      },
      {
        id: 'ipc',
        label: 'IPC & Signals',
        sublabel: 'Pipes · Shm · Mutex · Sig',
        x: 444,
        y: 162,
        width: 170,
        height: 72,
        layer: 'runtime',
        description: 'Coordinates shared memory, mutex/semaphore synchronization, and signal forwarding (SIGINT, SIGTSTP, SIGCHLD).',
        details: ['POSIX pipes & shared memory', 'Mutex & semaphore guards', 'Async-signal-safe handlers'],
      },
    ],
    diagramEdges: [
      { from: 'x11', to: 'parser', label: 'cmd line' },
      { from: 'parser', to: 'executor', label: 'stages' },
      { from: 'x11', to: 'history', label: 'recall' },
      { from: 'executor', to: 'posix', label: 'spawn' },
      { from: 'executor', to: 'ipc', label: 'wire FDs' },
      { from: 'posix', to: 'ipc', label: 'signals' },
    ],
    snippets: [
      {
        title: 'Pipeline Stage Execution Pattern (POSIX C)',
        language: 'c',
        isIllustrative: true,
        caption: 'Illustrative pattern demonstrating descriptor chaining and cleanup across pipeline commands; view full source in shashyTerminal repository.',
        code: `int run_pipeline(Command *stages, int n) {
    int prev_read = -1;

    for (int i = 0; i < n; i++) {
        int pipefd[2] = {-1, -1};
        if (i < n - 1 && pipe(pipefd) < 0) {
            perror("pipe");
            return -1;
        }

        pid_t pid = fork();
        if (pid == 0) {
            if (prev_read != -1) {
                dup2(prev_read, STDIN_FILENO);
                close(prev_read);
            }
            if (pipefd[1] != -1) {
                close(pipefd[0]);
                dup2(pipefd[1], STDOUT_FILENO);
                close(pipefd[1]);
            }
            execvp(stages[i].argv[0], stages[i].argv);
            perror("execvp");
            _exit(127);
        }

        if (prev_read != -1) close(prev_read);
        if (pipefd[1] != -1) close(pipefd[1]);
        prev_read = pipefd[0];
    }

    while (waitpid(-1, NULL, 0) > 0) {}
    return 0;
}`,
      },
    ],
    comparison: {
      domain: 'Systems Programming / OS',
      primaryLanguage: 'C (POSIX + X11)',
      architecture: 'GUI Event Loop + Multi-Process Shell',
      keyMechanism: 'fork/execvp, pipes, dup2, signals, IPC',
      verification: 'GitHub Repo (shashyTerminal)',
    },
    metricsSummary: [
      { label: 'Core Language', value: 'C', context: 'Direct POSIX & X11 calls' },
      { label: 'UI Layer', value: 'X11', context: 'Graphical multi-tab window' },
      { label: 'Process Primitives', value: '6+', context: 'fork, execvp, waitpid, pipe, dup, signals' },
      { label: 'Status', value: 'Complete', context: 'Public source on GitHub' },
    ],
  },
  {
    id: 'battery-soh',
    slug: 'battery-soh-rul',
    index: '02',
    title: 'Battery SOH & RUL Prediction using TDAN + ML Models',
    shortTitle: 'Battery SOH & RUL',
    subtitle: 'Intelligent Battery Health Monitoring and Remaining Useful Life Prediction',
    category: 'AI & ML',
    status: 'Completed',
    featured: true,
    featuredRank: 2,
    technologies: [
      'Python',
      'PyTorch',
      'Scikit-learn',
      'XGBoost',
      'Random Forest',
      'TDAN',
      'Machine Learning',
    ],
    summary:
      'Hybrid machine learning pipeline combining a Temporal Deep Attention Network (TDAN) with Random Forest (baseline) and XGBoost (stronger/final model) to estimate battery State of Health (SOH) and Remaining Useful Life (RUL). Associated with Patent Application No. 202641073777.',
    overview:
      'The project develops a hybrid machine learning pipeline to estimate battery State of Health (SOH) and predict Remaining Useful Life (RUL) using temporal information from historical battery degradation data—serving electric vehicles, energy storage systems, and battery management systems.',
    screenshots: [assetUrl('projects/battery-soh-dashboard.png')],
    motivation:
      'Traditional monitoring methods often rely on predefined thresholds or isolated measurements. Because lithium-ion battery degradation is a time-dependent process accumulated across repeated charging and discharging cycles, a single snapshot cannot adequately capture underlying degradation trends. Combining TDAN temporal feature extraction with downstream tree-based predictors bridges sequence representation learning and structured regression.',
    githubUrl: 'https://github.com/Chaudhary-2004/battery-soh-repo',
    githubCloneUrl: 'https://github.com/Chaudhary-2004/battery-soh-repo.git',
    patentNumber: '202641073777',
    patentPortalUrl: 'https://iprsearch.ipindia.gov.in/PublicSearch/',
    highlights: [
      'Developed a hybrid TDAN and machine learning pipeline for battery SOH estimation and RUL prediction.',
      'Applied temporal feature extraction to capture degradation-related information across battery operating cycles.',
      'Integrated Random Forest (baseline) and XGBoost (final/stronger model) for predictive modelling.',
      'Evaluated prediction performance using MAE, RMSE, R², MAPE, and residual analysis.',
      'Associated with published Indian Patent Application No. 202641073777.',
    ],
    pipelineSteps: [
      {
        step: '01',
        title: 'Battery cycle data',
        detail: 'Historical charging and discharging measurements across operating cycles.',
      },
      {
        step: '02',
        title: 'Data preparation',
        detail: 'Prepare cycle-wise time-series inputs and relevant degradation features.',
      },
      {
        step: '03',
        title: 'TDAN feature extraction',
        detail: 'Learn temporal patterns and emphasize informative degradation intervals.',
      },
      {
        step: '04',
        title: 'Feature representation',
        detail: 'Produce compact temporal feature vectors for downstream prediction.',
      },
      {
        step: '05',
        title: 'ML prediction models',
        detail: 'Feed learned representations into Random Forest (baseline) and XGBoost.',
      },
      {
        step: '06',
        title: 'Predictions',
        detail: 'Estimate both current State of Health (SOH) and Remaining Useful Life (RUL).',
      },
      {
        step: '07',
        title: 'Evaluation',
        detail: 'Assess predictions with MAE, RMSE, R², MAPE, and residual analysis.',
      },
    ],
    evaluationMetricsTable: [
      { metric: 'MAE', measures: 'Average absolute prediction error' },
      { metric: 'RMSE', measures: 'Penalizes larger prediction errors more heavily' },
      { metric: 'R²', measures: 'Measures how much target variation is explained by the model' },
      { metric: 'MAPE', measures: 'Average percentage prediction error' },
      { metric: 'Residual analysis', measures: 'Examines the distribution and patterns of prediction errors' },
    ],
    roleEmphasis: [
      {
        role: 'NVIDIA — AI/ML & accelerated computing',
        focus: 'TDAN architecture, PyTorch implementation, and temporal attention modelling.',
      },
      {
        role: 'Amazon — SDE / backend',
        focus: 'Modular pipeline stages, reproducible evaluation, and structured data processing.',
      },
      {
        role: 'Google — Software engineering',
        focus: 'Hybrid model architecture design and rigorous multi-metric evaluation.',
      },
      {
        role: 'General SDE',
        focus: 'End-to-end data pipelines and clean component integration between deep & classical ML.',
      },
    ],
    pendingDetails: [
      'Exact dataset name and source citation',
      'Exact TDAN layer architecture and attention configuration',
      'Final input feature list and preprocessing parameters',
      'Actual experimental MAE, RMSE, R², and MAPE values for SOH and RUL',
      'Verified Random Forest vs. XGBoost numeric comparison table',
    ],
    implementationSections: [
      {
        heading: '1. Temporal Data & Feature Extraction',
        body: 'Battery degradation is not independent of previous operating cycles. Earlier cycles reveal cumulative fade trajectories that isolated measurements miss. This stage transforms raw or prepared battery-cycle logs into structured temporal representations.',
        points: [
          'Voltage characteristics across charge/discharge curves',
          'Charging and discharging behaviour over repeated cycles',
          'Cycle index and time-related measurements',
          'Historical capacity degradation measurements',
        ],
      },
      {
        heading: '2. Temporal Deep Attention Network (TDAN)',
        body: 'Not every segment of a battery degradation sequence contributes equally to predicting future health. TDAN learns adaptive attention weights so informative degradation regimes receive stronger emphasis than less informative intervals, emitting a rich temporal feature representation for downstream ML models.',
        points: [
          'Why combine TDAN with tree-based models? A purely tabular model does not explicitly learn temporal sequence dependencies.',
          'TDAN handles sequential representation learning while Random Forest and XGBoost handle nonlinear structured regression.',
        ],
      },
      {
        heading: '3. Random Forest (Baseline)',
        body: 'Random Forest serves as the ensemble tree baseline, combining multiple decision trees to establish a grounded comparison benchmark over the extracted feature representations.',
        points: [
          'Models nonlinear degradation relationships robustly via bagging',
          'Effective on structured temporal feature representations',
          'Provides a clear baseline against gradient boosting',
        ],
      },
      {
        heading: '4. XGBoost (Final / Stronger Model)',
        body: 'XGBoost applies gradient boosting where successive decision trees correct residual errors from earlier trees. Across prior project evaluations, XGBoost served as the stronger/final prediction model compared with the Random Forest baseline.',
        points: [
          'Strong predictive performance on structured representations',
          'Built-in L1/L2 regularization to reduce overfitting risk',
          'Captures complex nonlinear feature interactions efficiently',
        ],
      },
      {
        heading: '5. Dual SOH & RUL Prediction',
        body: 'The hybrid pipeline estimates both current Battery State of Health (SOH) and Remaining Useful Life (RUL), evaluated directly against actual target trajectories to verify both present-condition estimation and long-horizon forecasting accuracy.',
      },
    ],
    challenges: [
      {
        challenge: 'Capturing long-term temporal degradation patterns across many charge/discharge cycles.',
        decision: 'Used TDAN sequence learning with adaptive attention weighting instead of relying solely on single-cycle thresholds.',
      },
      {
        challenge: 'Extracting informative features from noisy battery-cycle sequences.',
        decision: 'Organized cycle-wise voltage, charge/discharge, cycle index, capacity, and timing signals into clean sequential inputs.',
      },
      {
        challenge: 'Combining deep learning representations with traditional ML models cleanly.',
        decision: 'Decoupled temporal representation learning (TDAN) from downstream regression (Random Forest & XGBoost) inside a modular 7-stage pipeline.',
      },
      {
        challenge: 'Avoiding overfitting during model training while predicting both current health and future life.',
        decision: 'Paired ensemble baselines (Random Forest) with regularized gradient boosting (XGBoost) and inspected both SOH and RUL error residuals.',
      },
      {
        challenge: 'Understanding systematic prediction errors beyond a single aggregate score.',
        decision: 'Evaluated MAE, RMSE, R², and MAPE together with residual distribution analysis across cycle trajectories.',
      },
    ],
    futureWork: [
      'Publish verified numeric MAE, RMSE, R², and MAPE tables once exact experiment logs are attached',
      'Cross-chemistry evaluation and prediction interval uncertainty estimation',
      'Model quantization / lightweight inference for embedded BMS deployment',
    ],
    diagramNote: '7-stage hybrid pipeline: click any node to inspect how TDAN feeds Random Forest & XGBoost.',
    diagramNodes: [
      {
        id: 'cycle_data',
        label: '01. Cycle Data',
        sublabel: 'Charge / Discharge',
        x: 20,
        y: 34,
        width: 146,
        height: 70,
        layer: 'interface',
        description: 'Historical charging and discharging measurements capturing voltage, cycle index, capacity fade, and timing signals.',
        details: ['Voltage characteristics', 'Charge/discharge behaviour', 'Capacity & time logs'],
      },
      {
        id: 'prep',
        label: '02. Data Prep',
        sublabel: 'Cycle Time-Series',
        x: 194,
        y: 34,
        width: 146,
        height: 70,
        layer: 'core',
        description: 'Prepares cycle-wise time-series sequences and normalized features ready for temporal attention encoding.',
        details: ['Sequence windowing', 'Cycle-wise structuring', 'Relevant feature prep'],
      },
      {
        id: 'tdan',
        label: '03. TDAN',
        sublabel: 'Temporal Attention',
        x: 368,
        y: 34,
        width: 146,
        height: 70,
        layer: 'core',
        description: 'Temporal Deep Attention Network learns degradation patterns and weights informative portions of the battery sequence.',
        details: ['PyTorch sequence encoder', 'Adaptive attention weights', 'Highlights key fade regimes'],
      },
      {
        id: 'repr',
        label: '04. Features',
        sublabel: 'Temporal Vector',
        x: 542,
        y: 34,
        width: 146,
        height: 70,
        layer: 'runtime',
        description: 'Compact temporal feature representations produced by TDAN and passed directly to downstream tree-based models.',
        details: ['Bridge: DL → tabular ML', 'Preserves cycle history'],
      },
      {
        id: 'ml',
        label: '05. ML Models',
        sublabel: 'RF & XGBoost',
        x: 454,
        y: 150,
        width: 162,
        height: 72,
        layer: 'runtime',
        description: 'Random Forest serves as the nonlinear baseline; XGBoost serves as the stronger/final gradient-boosted regressor.',
        details: ['Random Forest (baseline)', 'XGBoost (stronger/final)', 'Regularized tree ensembles'],
      },
      {
        id: 'preds',
        label: '06. Predictions',
        sublabel: 'SOH (%) & RUL',
        x: 244,
        y: 150,
        width: 162,
        height: 72,
        layer: 'output',
        description: 'Generates dual outputs: current State of Health percentage (SOH) and Remaining Useful Life in cycles (RUL).',
        details: ['SOH = present condition', 'RUL = remaining cycles'],
      },
      {
        id: 'eval',
        label: '07. Evaluation',
        sublabel: 'MAE · RMSE · R² · MAPE',
        x: 20,
        y: 150,
        width: 176,
        height: 72,
        layer: 'output',
        description: 'Benchmarks actual vs. predicted trajectories using MAE, RMSE, R², MAPE, and residual distribution analysis.',
        details: ['MAE, RMSE, R², MAPE', 'Residual error plots', 'RF vs. XGBoost comparison'],
      },
    ],
    diagramEdges: [
      { from: 'cycle_data', to: 'prep' },
      { from: 'prep', to: 'tdan' },
      { from: 'tdan', to: 'repr', label: 'attn' },
      { from: 'repr', to: 'ml', label: 'embed' },
      { from: 'ml', to: 'preds' },
      { from: 'preds', to: 'eval' },
    ],
    snippets: [
      {
        title: 'Temporal Attention Weighting Block (PyTorch)',
        language: 'python',
        isIllustrative: true,
        caption: 'Illustrative temporal attention aggregation pattern; view battery-soh-repo for the full repository source.',
        code: `import torch
import torch.nn as nn

class TemporalAttentionPool(nn.Module):
    def __init__(self, hidden_dim: int):
        super().__init__()
        self.proj = nn.Linear(hidden_dim, hidden_dim)
        self.score = nn.Linear(hidden_dim, 1, bias=False)

    def forward(self, seq_out: torch.Tensor):
        # seq_out: [batch, seq_len, hidden_dim]
        energy = torch.tanh(self.proj(seq_out))
        weights = torch.softmax(self.score(energy), dim=1)
        context = torch.sum(weights * seq_out, dim=1)
        return context, weights`,
      },
    ],
    comparison: {
      domain: 'Machine Learning / Prognostics',
      primaryLanguage: 'Python (PyTorch, XGBoost, RF)',
      architecture: '7-Stage Hybrid TDAN → Tree ML',
      keyMechanism: 'Temporal attention + RF baseline / XGBoost',
      verification: 'Patent 202641073777 + GitHub Repo',
    },
    metricsSummary: [
      { label: 'Patent Application', value: '202641073777', context: 'Published · IP India portal' },
      { label: 'Hybrid Pipeline', value: '7 Stages', context: 'TDAN → RF / XGBoost' },
      { label: 'Eval Suite', value: '4 + Residuals', context: 'MAE, RMSE, R², MAPE' },
      { label: 'Final Model', value: 'XGBoost', context: 'Stronger vs. RF baseline' },
    ],
  },
  {
    id: 'hospital-rl',
    slug: 'hospital-scheduling-rl',
    index: '03',
    title: 'Reinforcement Learning Based Hospital Scheduling System',
    shortTitle: 'Hospital Scheduling RL',
    subtitle: 'Intelligent Hospital Scheduling and Resource Allocation using Reinforcement Learning',
    category: 'Reinforcement Learning',
    status: 'Completed',
    featured: true,
    featuredRank: 3,
    technologies: [
      'Python',
      'Reinforcement Learning',
      'Q-Learning',
      'Linear Q-Learning',
      'DQN',
      'DDQN',
      'MDP',
      'Streamlit',
    ],
    summary:
      'Simulation-based hospital scheduling system formulated as a Markov Decision Process (MDP) implementing Q-Learning, Linear Q-Learning, DQN, and Double DQN (DDQN) with priority fairness-gap analysis and an interactive deployed Streamlit dashboard.',
    overview:
      'This project develops a simulation-based hospital scheduling system that applies reinforcement learning algorithms to optimize patient scheduling, doctor assignment, appointment slots, and ICU resource allocation while explicitly examining fairness across patient priority groups.',
    screenshots: [assetUrl('projects/hospital-rl-streamlit-dashboard.png')],
    motivation:
      'Hospitals continuously allocate limited doctors, appointment slots, and ICU capacity amid stochastic patient arrivals and varying clinical priority. Traditional fixed rules struggle when conditions shift dynamically. Formulating scheduling as a sequential decision-making MDP allows agents to learn adaptive policies while surfacing the trade-off between utilization and priority fairness.',
    githubUrl: 'https://github.com/Chaudhary-2004/RL-Hospital-Scheduling-Reinforcement-Learning',
    githubCloneUrl: 'https://github.com/Chaudhary-2004/RL-Hospital-Scheduling-Reinforcement-Learning.git',
    liveDemoUrl: 'https://rl-hospital-scheduling-reinforcement-learning-qnmzexvccryzykg9.streamlit.app/',
    highlights: [
      'Developed a simulation-based hospital scheduling system using Markov Decision Process (MDP) formulation.',
      'Implemented Q-Learning, Linear Q-Learning, Deep Q-Network (DQN), and Double Deep Q-Network (DDQN).',
      'Applied reinforcement learning to patient scheduling, doctor assignment, and ICU resource allocation.',
      'Evaluated scheduling policies using reward-based analysis, resource utilization, and priority-wise fairness comparisons.',
      'Built and deployed an interactive Streamlit dashboard for policy visualization and training analytics.',
    ],
    pipelineSteps: [
      {
        step: '01',
        title: 'Hospital simulation environment',
        detail: 'Patient arrivals, doctor availability, appointment slots, and ICU resources.',
      },
      {
        step: '02',
        title: 'State representation',
        detail: 'Convert current hospital conditions into agent-observable state vectors.',
      },
      {
        step: '03',
        title: 'RL algorithm',
        detail: 'Train Q-Learning, Linear Q-Learning, DQN, and DDQN value estimators.',
      },
      {
        step: '04',
        title: 'Scheduling policy',
        detail: 'Select patient, doctor, and resource allocation actions from the learned policy.',
      },
      {
        step: '05',
        title: 'Environment transition',
        detail: 'Update waiting queues, active slots, doctor availability, and ICU occupancy.',
      },
      {
        step: '06',
        title: 'Reward and evaluation',
        detail: 'Measure cumulative reward, resource utilization, waiting times, and fairness gap.',
      },
      {
        step: '07',
        title: 'Streamlit dashboard',
        detail: 'Visualize rewards, learned policies, priority outcomes, and training analytics live.',
      },
    ],
    dashboardModules: [
      {
        index: '01',
        title: 'Simulation overview',
        items: ['Patient arrivals', 'Scheduling queue', 'Doctor availability', 'Resource utilization'],
      },
      {
        index: '02',
        title: 'Algorithm comparison',
        items: ['Q-Learning', 'Linear Q-Learning', 'DQN', 'DDQN'],
      },
      {
        index: '03',
        title: 'Training analytics',
        items: ['Cumulative reward', 'Reward progression', 'Training performance', 'Policy analysis'],
      },
      {
        index: '04',
        title: 'Scheduling analytics',
        items: ['Patient waiting time', 'Resource utilization', 'Scheduling allocation', 'Priority-wise performance'],
      },
      {
        index: '05',
        title: 'Fairness analytics',
        items: ['High- vs. low-priority outcomes', 'Waiting-time differences', 'Fairness-gap visualization'],
      },
    ],
    roleEmphasis: [
      {
        role: 'NVIDIA — AI/ML & accelerated computing',
        focus: 'DQN, Double DQN (DDQN), and neural-network-based value learning.',
      },
      {
        role: 'Amazon — SDE / backend',
        focus: 'Simulation environment design, policy execution, and constrained resource allocation.',
      },
      {
        role: 'Google — Software engineering',
        focus: 'Algorithm design, MDP formulation, and multi-objective optimization.',
      },
      {
        role: 'General SDE',
        focus: 'State management, decision logic, fairness diagnostics, and interactive tooling.',
      },
    ],
    pendingDetails: [
      'Exact state vector encoding and dimensionality',
      'Exact action space specification and hard scheduling constraints',
      'Actual numerical reward function coefficients used in training',
      'Simulation configuration and patient-arrival / no-show assumptions',
      'Verified numeric results comparing Q-Learning, Linear Q-Learning, DQN, and DDQN',
      'Actual waiting-time, utilization, and fairness-gap experiment figures',
    ],
    implementationSections: [
      {
        heading: '1. State Space (S)',
        body: 'The state encodes the current operational condition of the hospital simulator so the RL agent can make context-aware triage and slot assignment decisions.',
        points: [
          'Current time or scheduling slot',
          'Patient arrivals and waiting queue length',
          'Patient priority levels (high vs. low priority tiers)',
          'Doctor availability and appointment-slot availability',
          'ICU resource availability and no-show probabilities',
        ],
      },
      {
        heading: '2. Action Space (A)',
        body: 'At each step, the agent selects a feasible scheduling action based on queue state and active resource constraints.',
        points: [
          'Assign a patient to an available appointment slot',
          'Select an available doctor',
          'Allocate available clinical / ICU resources',
          'Postpone a scheduling decision when immediate allocation is unavailable',
        ],
      },
      {
        heading: '3. Reward Function Design (R)',
        body: 'The reward signal guides the policy across competing operational objectives—minimizing patient waiting time, reducing idle doctor/resource capacity, improving utilization, respecting priority, and accounting for fairness.',
      },
      {
        heading: '4. Multi-Algorithm RL Implementation',
        body: 'Comparing tabular Q-Learning, Linear Q-Learning, DQN, and Double DQN on the same MDP highlights how state representation complexity and action-value overestimation bias affect scheduling quality.',
      },
    ],
    rlAlgorithms: [
      {
        name: 'Q-Learning',
        representation: 'Tabular Q(s, a) lookup table',
        stability: 'Foundational model-free baseline on discrete states',
        tradeoff: 'Scales poorly as queue, doctor & ICU combinations expand',
        role: 'Interpretable tabular baseline for comparison',
      },
      {
        name: 'Linear Q-Learning',
        representation: 'wₐᵀ φ(s) linear feature approximation',
        stability: 'Generalizes across larger state spaces efficiently',
        tradeoff: 'Cannot model sharp nonlinear congestion interactions alone',
        role: 'Bridges tabular learning and deep neural networks',
      },
      {
        name: 'DQN',
        representation: 'Neural Q-network + experience training',
        stability: 'Captures complex nonlinear state representations',
        tradeoff: 'Single max operator can overestimate action values',
        role: 'Deep value-based scheduling policy learner',
      },
      {
        name: 'DDQN (Double DQN)',
        representation: 'Online select · target evaluate networks',
        stability: 'Mitigates maximization / overestimation bias',
        tradeoff: 'Requires coordinated online and target network syncing',
        role: 'Stabilized deep RL estimator for dynamic ICU scheduling',
      },
    ],
    challenges: [
      {
        challenge: 'Converting a dynamic, multi-constraint hospital scheduling problem into a well-posed MDP.',
        decision: 'Structured discrete time slots with explicit queue, doctor, appointment, ICU, and no-show state components.',
      },
      {
        challenge: 'Designing a reward function that balances waiting time, idle resources, urgency, and equity.',
        decision: 'Combined allocation rewards with waiting, idle, and unfairness penalty terms rather than optimizing throughput alone.',
      },
      {
        challenge: 'Preventing high-throughput policies from repeatedly starving lower-priority patients.',
        decision: 'Paired cumulative reward with explicit priority-wise fairness gap evaluation (|W_high − W_low|) while preserving clinical urgency.',
      },
      {
        challenge: 'Comparing tabular, linear, and neural-network-based RL algorithms under matching conditions.',
        decision: 'Evaluated Q-Learning, Linear Q-Learning, DQN, and DDQN against the same simulator transitions and surfaced differences inside Streamlit.',
      },
    ],
    futureWork: [
      'Publish exact numeric comparison table across all 4 RL agents and arrival distributions',
      'Explore constrained RL (PPO / CMDP) with explicit waiting-time bounds',
      'Multi-department / multi-hospital surge balancing simulations',
    ],
    diagramNote: '7-stage hospital scheduling RL loop: click any node to inspect state, action, reward, and dashboard flow.',
    diagramNodes: [
      {
        id: 'env',
        label: '01. Hospital Env',
        sublabel: 'Arrivals · Doctors · ICU',
        x: 20,
        y: 34,
        width: 152,
        height: 70,
        layer: 'interface',
        description: 'Simulates patient arrivals, priority queues, doctor availability, appointment slots, no-show probabilities, and ICU capacity.',
        details: ['Stochastic arrivals', 'Doctor & slot capacity', 'Finite ICU resources'],
      },
      {
        id: 'state',
        label: '02. State Repr',
        sublabel: 'Observable sₜ',
        x: 198,
        y: 34,
        width: 146,
        height: 70,
        layer: 'core',
        description: 'Transforms current hospital conditions into agent-observable state tuples or feature vectors φ(s).',
        details: ['Queue & priority state', 'Doctor / slot availability', 'ICU & time slot'],
      },
      {
        id: 'algo',
        label: '03. RL Algorithm',
        sublabel: 'Q · Lin-Q · DQN · DDQN',
        x: 370,
        y: 34,
        width: 156,
        height: 70,
        layer: 'core',
        description: 'Updates action-value estimates using tabular Q-Learning, Linear Q-Learning, DQN, or Double DQN (DDQN).',
        details: ['Tabular & linear baselines', 'DQN neural approximator', 'DDQN debiased target'],
      },
      {
        id: 'policy',
        label: '04. Policy π(s)',
        sublabel: 'Select Action aₜ',
        x: 552,
        y: 34,
        width: 138,
        height: 70,
        layer: 'runtime',
        description: 'Selects scheduling actions: assign appointment slot, pick available doctor, allocate ICU, or postpone.',
        details: ['Exploration / exploitation', 'Constraint-aware action'],
      },
      {
        id: 'transition',
        label: '05. Transition',
        sublabel: 'Next State sₜ₊₁',
        x: 458,
        y: 150,
        width: 162,
        height: 72,
        layer: 'runtime',
        description: 'Applies selected scheduling action to update patient queues, service slots, and resource availability.',
        details: ['Queue updates', 'Occupancy transitions', 'Discharges & no-shows'],
      },
      {
        id: 'reward',
        label: '06. Reward & Eval',
        sublabel: 'Wait · Util · Fairness',
        x: 244,
        y: 150,
        width: 166,
        height: 72,
        layer: 'output',
        description: 'Computes scalar reward feedback and tracks waiting-time disparity / fairness gap between priority tiers.',
        details: ['Allocation vs. wait/idle', 'FG = |W_high − W_low|'],
      },
      {
        id: 'dash',
        label: '07. Streamlit App',
        sublabel: 'Live Analytics UI',
        x: 20,
        y: 150,
        width: 176,
        height: 72,
        layer: 'output',
        description: 'Interactive deployed dashboard covering simulation overview, algorithm comparison, training, scheduling, and fairness analytics.',
        details: ['5 analytics views', 'Public Streamlit live demo'],
      },
    ],
    diagramEdges: [
      { from: 'env', to: 'state' },
      { from: 'state', to: 'algo', label: 'sₜ' },
      { from: 'algo', to: 'policy' },
      { from: 'policy', to: 'transition', label: 'aₜ' },
      { from: 'transition', to: 'reward', label: 'sₜ₊₁' },
      { from: 'reward', to: 'algo', label: 'rₜ' },
      { from: 'reward', to: 'dash' },
    ],
    snippets: [
      {
        title: 'Double DQN Target Computation Pattern',
        language: 'python',
        isIllustrative: true,
        caption: 'Illustrative DDQN update decoupling online action selection from target network evaluation.',
        code: `import torch

def compute_ddqn_target(rewards, next_states, dones, gamma, online_net, target_net):
    with torch.no_grad():
        # Online network selects the greedy next action
        best_actions = online_net(next_states).argmax(dim=1, keepdim=True)
        # Target network evaluates the selected action (reduces overestimation bias)
        next_q = target_net(next_states).gather(1, best_actions).squeeze(1)
        return rewards + gamma * next_q * (1.0 - dones)`,
      },
    ],
    comparison: {
      domain: 'Reinforcement Learning / Optimization',
      primaryLanguage: 'Python (RL, Streamlit)',
      architecture: '7-Stage MDP Loop + Live Dashboard',
      keyMechanism: 'Q, Linear Q, DQN, DDQN + Fairness Gap',
      verification: 'Live Streamlit Demo + GitHub Repo',
    },
    metricsSummary: [
      { label: 'RL Algorithms', value: '4 Agents', context: 'Q, Linear Q, DQN, DDQN' },
      { label: 'Formulation', value: 'MDP', context: '(S, A, P, R, γ) simulator' },
      { label: 'Equity Metric', value: '|Wₕ − Wₗ|', context: 'Priority fairness analysis' },
      { label: 'Dashboard', value: 'Live App', context: '5 modules on Streamlit' },
    ],
  },
  {
    id: 'healthcare-ml',
    slug: 'healthcare-disease-prediction',
    index: '04',
    title: 'Healthcare Data Science & Disease Prediction System',
    shortTitle: 'Healthcare Prediction',
    subtitle: 'End-to-end supervised analytics & multi-model disease classification pipeline',
    category: 'AI & ML',
    status: 'Completed',
    featured: false,
    featuredRank: 4,
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn'],
    summary:
      'End-to-end healthcare analytics pipeline covering data cleaning, preprocessing, and comparative evaluation across multiple machine learning classifiers—achieving over 85% prediction accuracy.',
    overview:
      'Built a structured machine learning pipeline for clinical tabular datasets to turn raw health records into reproducible disease prediction models. The workflow covers exploratory analysis, missing-value handling, feature encoding and scaling, model benchmarking, and metric validation across multiple Scikit-learn classifiers.',
    screenshots: [assetUrl('projects/healthcare-analytics-dashboard.svg')],
    motivation:
      'Healthcare classification pipelines require disciplined preprocessing and side-by-side baseline comparisons so accuracy gains come from reliable generalization rather than noisy unscaled inputs or ad-hoc tuning.',
    githubUrl: undefined,
    githubStatusNote: 'Repository URL pending confirmation',
    highlights: [
      'End-to-end healthcare data preprocessing and feature preparation pipeline',
      'Side-by-side comparison of multiple Scikit-learn classification models',
      'Achieved over 85% prediction accuracy on evaluated disease classification task',
      'Structured exploratory analytics using Pandas and NumPy',
    ],
    implementationSections: [
      {
        heading: 'Dataset Preparation & Preprocessing',
        body: 'Raw clinical attributes were inspected for distributions, missing entries, and class balance before applying standardized scaling and categorical encoding pipelines inside Scikit-learn.',
        points: [
          'Missing value imputation and anomaly inspection',
          'Feature normalization to keep distance- and gradient-based models comparable',
          'Consistent train/test partitioning for fair evaluation',
        ],
      },
      {
        heading: 'Multi-Model Comparison & Validation',
        body: 'Multiple supervised classifiers were trained on identical preprocessed splits to evaluate accuracy-interpretability trade-offs, reaching over 85% prediction accuracy.',
        points: [
          'Baseline linear and tree-based classifiers compared systematically',
          'Evaluated prediction accuracy (>85%) alongside classification error patterns',
        ],
      },
    ],
    challenges: [
      {
        challenge: 'Mixed numeric scales and noisy patient entries degrading linear classifier stability.',
        decision: 'Unified preprocessing steps so scaling parameters were fit strictly on training partitions and applied identically at evaluation time.',
      },
    ],
    futureWork: [
      'Link verified GitHub repository once confirmed',
      'Add SHAP feature attribution visualizations for clinical interpretability',
      'Extend evaluation with calibration curves and sensitivity/specificity tuning',
    ],
    diagramNote: 'Click any pipeline stage to review the workflow.',
    diagramNodes: [
      {
        id: 'ingest',
        label: 'Clinical Dataset',
        sublabel: 'Pandas Ingestion',
        x: 24,
        y: 88,
        width: 146,
        height: 76,
        layer: 'interface',
        description: 'Loads raw tabular healthcare attributes and runs exploratory checks for missing values and distributions.',
        details: ['Schema & dtype validation', 'Missing-value profiling', 'Target distribution check'],
      },
      {
        id: 'prep',
        label: 'Preprocessing',
        sublabel: 'Clean · Encode · Scale',
        x: 198,
        y: 88,
        width: 146,
        height: 76,
        layer: 'core',
        description: 'Imputes missing entries, encodes features, and standardizes numeric ranges prior to model fitting.',
        details: ['Imputation strategy', 'Train-only scaler fit', 'Feature matrix assembly'],
      },
      {
        id: 'models',
        label: 'Model Suite',
        sublabel: 'Scikit-learn Classifiers',
        x: 372,
        y: 88,
        width: 146,
        height: 76,
        layer: 'runtime',
        description: 'Trains and compares multiple supervised machine learning models on the exact same preprocessed splits.',
        details: ['Multiple baseline models', 'Consistent split protocol', 'Hyperparameter tuning'],
      },
      {
        id: 'result',
        label: 'Evaluation',
        sublabel: '>85% Accuracy',
        x: 546,
        y: 88,
        width: 146,
        height: 76,
        layer: 'output',
        description: 'Evaluates candidate models and selects the strongest performer achieving over 85% prediction accuracy.',
        details: ['>85% prediction accuracy', 'Error pattern analysis', 'Model selection'],
      },
    ],
    diagramEdges: [
      { from: 'ingest', to: 'prep' },
      { from: 'prep', to: 'models' },
      { from: 'models', to: 'result' },
    ],
    snippets: [
      {
        title: 'Leakage-Free Model Comparison Pipeline (Scikit-learn)',
        language: 'python',
        isIllustrative: true,
        caption: 'Illustrative Scikit-learn pipeline pattern for standardized multi-model comparison.',
        code: `from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.metrics import accuracy_score

def evaluate_model(clf, X_train, y_train, X_test, y_test):
    pipe = Pipeline([
        ("impute", SimpleImputer(strategy="median")),
        ("scale", StandardScaler()),
        ("model", clf),
    ])
    pipe.fit(X_train, y_train)
    preds = pipe.predict(X_test)
    return accuracy_score(y_test, preds)`,
      },
    ],
    comparison: {
      domain: 'Applied ML / Healthcare Analytics',
      primaryLanguage: 'Python (Scikit-learn)',
      architecture: 'Tabular ML Training Pipeline',
      keyMechanism: 'Preprocessing + multi-model classification',
      verification: '>85% accuracy · Repo link pending',
    },
    metricsSummary: [
      { label: 'Reported Accuracy', value: '>85%', context: 'Verified on resume brief' },
      { label: 'Core Stack', value: 'Python', context: 'Pandas, NumPy, Scikit-learn' },
      { label: 'Pipeline Type', value: 'End-to-End', context: 'Cleaning to model comparison' },
      { label: 'Repository', value: 'Pending', context: 'URL awaiting confirmation' },
    ],
  },
  {
    id: 'voice-assistant',
    slug: 'desktop-voice-assistant',
    index: '05',
    title: 'Personal Desktop Voice Assistant',
    shortTitle: 'Voice Assistant',
    subtitle: 'Speech-driven desktop automation and application launcher in Python',
    category: 'Automation',
    status: 'Completed',
    featured: false,
    featuredRank: 5,
    technologies: ['Python', 'SpeechRecognition', 'pyttsx3'],
    summary:
      'Voice-controlled desktop assistant built with Python, SpeechRecognition, and offline pyttsx3 text-to-speech synthesis for hands-free application launching and routine desktop automation.',
    overview:
      'Designed an interactive desktop assistant that captures microphone commands, transcribes spoken intents into normalized text instructions, executes local operating-system actions and application launches, and confirms outcomes with spoken audio feedback via pyttsx3.',
    screenshots: [assetUrl('projects/desktop-assistant-dashboard.svg')],
    motivation:
      'Exploring audio I/O pipelines, intent routing, and desktop OS scripting provided a practical hands-on bridge between speech interfaces and everyday local automation.',
    githubUrl: 'https://github.com/Chaudhary-2004/Desktop-Assistant',
    githubCloneUrl: 'https://github.com/Chaudhary-2004/Desktop-Assistant.git',
    highlights: [
      'Real-time microphone voice capture and transcription via SpeechRecognition',
      'Offline text-to-speech spoken responses using pyttsx3',
      'Command router for launching desktop applications and automation tasks',
      'Modular action handlers enabling straightforward addition of new voice commands',
    ],
    implementationSections: [
      {
        heading: 'Audio Capture & Speech-to-Text',
        body: 'Ambient noise adjustment precedes command listening so routine background sounds do not trigger false recognitions or dropped queries.',
        points: [
          'Continuous/triggered microphone capture loop',
          'Graceful fallback handling for unrecognized speech or timeouts',
        ],
      },
      {
        heading: 'Intent Dispatch & OS Automation',
        body: 'Transcribed phrases are normalized and routed to modular Python handlers controlling desktop application launches, quick queries, and system automation utilities, followed by pyttsx3 voice confirmation.',
        points: [
          'Deterministic command parsing with readable extension points',
          'Low-latency offline voice synthesis through pyttsx3',
        ],
      },
    ],
    challenges: [
      {
        challenge: 'Handling ambient noise spikes and silent/unintelligible captures without crashing the listener loop.',
        decision: 'Wrapped speech recognition calls with targeted exception handling and ambient calibration while notifying the user cleanly via TTS.',
      },
    ],
    futureWork: [
      'Wake-word detection using lightweight offline models',
      'Cross-platform shortcut configuration via JSON/YAML command manifests',
    ],
    diagramNote: 'Click a node to inspect the voice command execution path.',
    diagramNodes: [
      {
        id: 'mic',
        label: 'Audio Input',
        sublabel: 'Microphone Capture',
        x: 24,
        y: 88,
        width: 146,
        height: 76,
        layer: 'interface',
        description: 'Captures live voice utterances and calibrates against ambient room noise.',
        details: ['Ambient noise threshold', 'Listen timeout guards'],
      },
      {
        id: 'stt',
        label: 'SpeechRecognition',
        sublabel: 'Voice → Text',
        x: 198,
        y: 88,
        width: 146,
        height: 76,
        layer: 'core',
        description: 'Converts raw audio buffers into normalized lowercase text command strings.',
        details: ['Transcript normalization', 'Error recovery on unclear audio'],
      },
      {
        id: 'router',
        label: 'Command Router',
        sublabel: 'OS & App Automation',
        x: 372,
        y: 88,
        width: 146,
        height: 76,
        layer: 'runtime',
        description: 'Maps recognized commands to application launches and local desktop automation actions.',
        details: ['App launcher dispatch', 'Modular command handlers'],
      },
      {
        id: 'tts',
        label: 'pyttsx3 TTS',
        sublabel: 'Spoken Feedback',
        x: 546,
        y: 88,
        width: 146,
        height: 76,
        layer: 'output',
        description: 'Synthesizes offline audio confirmations for completed tasks or clarification prompts.',
        details: ['Offline TTS engine', 'Configurable voice rate'],
      },
    ],
    diagramEdges: [
      { from: 'mic', to: 'stt' },
      { from: 'stt', to: 'router' },
      { from: 'router', to: 'tts' },
    ],
    snippets: [
      {
        title: 'Safe Speech Loop Skeleton (Python)',
        language: 'python',
        isIllustrative: true,
        caption: 'Illustrative pattern for microphone capture, error handling, and pyttsx3 feedback.',
        code: `import speech_recognition as sr
import pyttsx3

def listen_command(recognizer: sr.Recognizer, mic: sr.Microphone) -> str | None:
    with mic as source:
        recognizer.adjust_for_ambient_noise(source, duration=0.4)
        audio = recognizer.listen(source, timeout=5)
    try:
        return recognizer.recognize_google(audio).lower().strip()
    except (sr.UnknownValueError, sr.RequestError):
        return None`,
      },
    ],
    comparison: {
      domain: 'Desktop Automation / Speech',
      primaryLanguage: 'Python',
      architecture: 'Event Loop (STT → Router → TTS)',
      keyMechanism: 'SpeechRecognition + pyttsx3 + OS dispatch',
      verification: 'GitHub Repo (Desktop-Assistant)',
    },
    metricsSummary: [
      { label: 'Speech Input', value: 'STT', context: 'SpeechRecognition library' },
      { label: 'Voice Output', value: 'Offline', context: 'pyttsx3 synthesis' },
      { label: 'Focus', value: 'Automation', context: 'App launch & desktop control' },
      { label: 'Status', value: 'Complete', context: 'Public source on GitHub' },
    ],
  },
  {
    id: 'nexus',
    slug: 'nexus-distributed-compute-engine',
    index: '06',
    title: 'NEXUS — Distributed Compute Engine',
    shortTitle: 'NEXUS',
    subtitle: 'In progress · Planned distributed job execution engine (roadmap preview only)',
    category: 'Distributed Systems',
    status: 'In progress',
    featured: false,
    featuredRank: 6,
    technologies: ['C++', 'Python', 'Linux', 'Distributed Systems', 'IPC', 'Multithreading', 'Computer Networks'],
    summary:
      'Active in-progress systems engineering project focused on designing a distributed compute engine. Listed strictly as a roadmap preview—no capabilities below are claimed as completed yet.',
    screenshots: [assetUrl('projects/nexus-dashboard.png')],
    overview:
      'NEXUS is currently under active design and early development as a future centerpiece project for distributed systems and backend software engineering. To maintain complete engineering accuracy, none of the planned subsystems listed on this page are claimed as finished or production-verified yet. Case-study benchmarks, verified implementation details, and demos will be published only as components are completed and tested.',
    motivation:
      'Following Terminator (single-machine OS and POSIX internals), NEXUS extends those concurrency and IPC fundamentals across thread pools, multiprocess workers, network boundaries, and fault-tolerant distributed scheduling.',
    githubUrl: 'https://github.com/Chaudhary-2004/NEXUS',
    githubCloneUrl: 'https://github.com/Chaudhary-2004/NEXUS.git',
    highlights: [
      'Current status: In progress — active repository available on GitHub',
      'Roadmap covers single-node concurrency through multi-node distributed workers',
      'No unbuilt features or benchmarks are claimed prior to working verification',
    ],
    implementationSections: [
      {
        heading: 'Engineering Transparency Notice',
        body: 'Every capability listed in the roadmap below represents planned engineering scope for NEXUS rather than completed functionality. As milestones pass integration and fault-injection testing in the repository, this case study will transition from planned blueprint to documented implementation.',
      },
    ],
    plannedRoadmap: [
      {
        milestone: '01. Job Abstraction & Lifecycle Management',
        scope: 'Planned state machine tracking queued, scheduled, running, succeeded, failed, and retried jobs.',
      },
      {
        milestone: '02. Thread-Safe Job Queue',
        scope: 'Planned concurrent queue with explicit locking and bounded backpressure semantics.',
      },
      {
        milestone: '03. Worker Pool & Scheduling',
        scope: 'Planned scheduler matching pending jobs to available compute slots.',
      },
      {
        milestone: '04. Multithreaded Execution',
        scope: 'Planned in-process parallel execution across managed worker threads.',
      },
      {
        milestone: '05. Multiprocess Workers & IPC',
        scope: 'Planned process-isolated workers communicating via structured inter-process channels.',
      },
      {
        milestone: '06. Network-Based Distributed Workers',
        scope: 'Planned TCP/socket worker registration, heartbeats, and remote task dispatch.',
      },
      {
        milestone: '07. Fault Tolerance & Retries',
        scope: 'Planned failure detection, bounded retry policies, and task reassignment.',
      },
      {
        milestone: '08. Monitoring & Execution Metrics',
        scope: 'Planned throughput, queue depth, and task latency instrumentation once core runtime runs.',
      },
    ],
    challenges: [
      {
        challenge: 'Keeping design incremental so single-node concurrency invariants are proven before adding network failure modes.',
        decision: 'Sequencing the roadmap strictly from local job lifecycle and thread-safe queueing → multiprocess IPC → distributed workers and retry semantics.',
      },
    ],
    futureWork: [
      'Publish verified benchmarks and real throughput charts only after worker runtime completion',
      'Document failure-injection tests (worker crash, heartbeat timeout, retry bounds)',
    ],
    diagramNote: 'Planned target architecture blueprint (In progress — not yet claimed complete). Click any block to inspect planned scope.',
    diagramNodes: [
      {
        id: 'client',
        label: 'Job Submission',
        sublabel: 'Planned · Lifecycle API',
        x: 24,
        y: 88,
        width: 146,
        height: 76,
        layer: 'interface',
        description: 'Planned client interface to submit jobs and query lifecycle states (queued, running, failed, done).',
        details: ['Planned: Job schema', 'Planned: Status transitions'],
      },
      {
        id: 'queue',
        label: 'Job Queue & Sched',
        sublabel: 'Planned · Thread-Safe',
        x: 198,
        y: 88,
        width: 146,
        height: 76,
        layer: 'core',
        description: 'Planned thread-safe queue and scheduler coordinating assignment across available workers.',
        details: ['Planned: Synchronized queue', 'Planned: Slot scheduling'],
      },
      {
        id: 'workers',
        label: 'Worker Pool',
        sublabel: 'Planned · Thread/Proc/Net',
        x: 372,
        y: 36,
        width: 152,
        height: 72,
        layer: 'runtime',
        description: 'Planned evolution from multithreaded workers to multiprocess IPC and network-connected nodes.',
        details: ['Planned: Thread & process pools', 'Planned: Network workers'],
      },
      {
        id: 'fault',
        label: 'Fault Tolerance',
        sublabel: 'Planned · Retries',
        x: 372,
        y: 156,
        width: 152,
        height: 72,
        layer: 'runtime',
        description: 'Planned heartbeat timeout detection and bounded retry coordination for failed tasks.',
        details: ['Planned: Heartbeat checks', 'Planned: Bounded retries'],
      },
      {
        id: 'metrics',
        label: 'Metrics & Logs',
        sublabel: 'Planned · Observability',
        x: 552,
        y: 88,
        width: 144,
        height: 76,
        layer: 'output',
        description: 'Planned execution telemetry once core job execution and worker runtimes are operational.',
        details: ['Planned: Queue depth', 'Planned: Execution timings'],
      },
    ],
    diagramEdges: [
      { from: 'client', to: 'queue', label: 'planned' },
      { from: 'queue', to: 'workers', label: 'planned' },
      { from: 'workers', to: 'fault', label: 'planned' },
      { from: 'fault', to: 'queue', label: 'retry' },
      { from: 'workers', to: 'metrics', label: 'planned' },
    ],
    snippets: [],
    comparison: {
      domain: 'Distributed Systems (Planned)',
      primaryLanguage: 'In progress',
      architecture: 'Queue + Scheduler + Worker Pool (Blueprint)',
      keyMechanism: 'Planned: Concurrency, IPC, network retries',
      verification: 'In progress · Repo linked',
    },
    metricsSummary: [
      { label: 'Status', value: 'In progress', context: 'Under active development' },
      { label: 'Roadmap Scope', value: '8 Stages', context: 'Planned milestones only' },
      { label: 'Claimed Benchmarks', value: 'None yet', context: 'Published when implemented' },
      { label: 'Repository', value: 'GitHub', context: 'Chaudhary-2004/NEXUS' },
    ],
  },
];

export const PROJECT_BY_ID: Record<string, Project> = Object.fromEntries(
  PROJECTS.map((p) => [p.id, p]),
);

export const PROJECT_BY_SLUG: Record<string, Project> = Object.fromEntries(
  PROJECTS.map((p) => [p.slug, p]),
);

export const CAREER_TIMELINE = [
  {
    date: '2026 – Present',
    title: 'M.Tech in Computer Science and Engineering',
    org: 'Indian Institute of Technology Kharagpur',
    type: 'Education',
  },
  {
    date: '2026',
    title: 'Patent Published (Application No. 202641073777)',
    org: 'Battery SOH & RUL Prediction using TDAN + ML Models',
    type: 'Patent',
  },
  {
    date: '2026',
    title: "Churn'26 Hackathon — Qualified for Round 2",
    org: 'Competitive Machine Learning',
    type: 'Hackathon',
  },
  {
    date: 'Active',
    title: 'NEXUS — Distributed Compute Engine (In progress)',
    org: 'Personal Systems Engineering Roadmap',
    type: 'Project',
  },
  {
    date: '2022 – 2026',
    title: 'B.Tech in Computer Science and Engineering · CGPA 9.07',
    org: 'Vellore Institute of Technology, Vellore',
    type: 'Education',
  },
];
