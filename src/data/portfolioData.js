const base = import.meta.env.BASE_URL;

export const PROFILE = {
  name: 'Divyam Gupta',
  handle: 'Hackedghost64',
  email: 'divyambkp06@gmail.com',
  githubUrl: 'https://github.com/Hackedghost64',
  tagline: 'I build deterministic dev tools, offline Android ASR, and low-latency CLIs.',
  rotatingRoles: [
    'AST Code Safety',
    'MCP Servers',
    'Offline Android ASR',
    'C99 & Kotlin CLIs',
    'PEFT LoRA Harnesses'
  ],
  stats: [
    { label: 'PUBLIC REPOS', value: 19, suffix: '' },
    { label: 'SIDECAR TESTS', value: 119, suffix: '' },
    { label: 'PHONON-2 ASR', value: 164, suffix: 'MB' },
    { label: 'CORE LANGUAGES', value: 8, suffix: '' }
  ]
};

export const PROJECTS = [
  {
    id: 'arch-sidecar',
    category: 'Systems & AI Tooling',
    title: 'arch-sidecar (Devrith)',
    subtitle: 'Local AST co-processor & MCP server',
    repo: 'https://github.com/Hackedghost64/arch-sidecar',
    cloneCmd: 'git clone https://github.com/Hackedghost64/arch-sidecar.git',
    stack: ['Python 3.9+', 'Python AST', 'MCP Server', 'CLI'],
    summary:
      'Open-source architectural control plane that gives AI coding agents 1-indexed symbol context, cross-file caller graphs, and compiler-grade AST preflight before edits land.',
    facts: [
      '119 passing tests covering AST syntax, lexical scope binding, and circular import checks',
      'Sub-100ms multi-language digest for TypeScript, JavaScript, Go, Rust, and Dart',
      'Transactional rollback on symbol extraction when circular hazards are detected',
      'Listed on Glama MCP Server directory with zero-dependency local footprint'
    ],
    image: `${base}assets/arch-sidecar.jpg`,
    imageAlt: 'arch-sidecar local indexing and AST pipeline visualization'
  },
  {
    id: 'neocortex',
    category: 'Systems & AI Tooling',
    title: 'neocortex',
    subtitle: 'Test-gated continual learning harness',
    repo: 'https://github.com/Hackedghost64/neocortex',
    cloneCmd: 'git clone https://github.com/Hackedghost64/neocortex.git',
    stack: ['Python', 'PEFT LoRA', 'pytest', 'Qwen2 / SmolLM2'],
    summary:
      'Experimental continual learning sandbox for small language models (Qwen2, SmolLM2-135M, Qwen2.5-Coder-0.5B) using isolated PEFT LoRA adapter slots instead of monolithic weight updates.',
    facts: [
      'Multi-slot PEFT LoRA routing (r=8, alpha=16) isolated per task domain',
      'Deterministic verification gate backed by pytest and subprocess exit codes',
      'Homeostatic loop controller prevents catastrophic drift across adaptation cycles'
    ],
    image: `${base}assets/neocortex-card.svg`,
    imageAlt: 'Neocortex PEFT LoRA routing and pytest verification gate diagram'
  },
  {
    id: 'anime-cli',
    category: 'Media & Mobile',
    title: 'anime-cli & anime-lite',
    subtitle: 'C99 / Python / Android mpv streamer',
    repo: 'https://github.com/Hackedghost64/anime-cli',
    cloneCmd: 'git clone https://github.com/Hackedghost64/anime-cli.git',
    stack: ['Kotlin', 'C99', 'Python 3.10+', 'mpv IPC', 'Jetpack Compose'],
    summary:
      'Terminal, web, and Android Jetpack Compose streaming client that emulates upstream APIs directly instead of scraping DOMs, cutting query latency and driving mpv over child-process IPC.',
    facts: [
      'Direct client API emulation — no headless browser overhead',
      'Automatic intro skipping, sub/dub track sync, and 1080p master stream extraction',
      'Cross-surface: terminal CLI, web bridge, and native Android Jetpack Compose app'
    ],
    image: `${base}assets/anime-cli.jpg`,
    imageAlt: 'anime-cli terminal and mpv player interface'
  },
  {
    id: 'better-whisper',
    category: 'Media & Mobile',
    title: 'better-whisper',
    subtitle: 'Offline on-device Android dictation',
    repo: 'https://github.com/Hackedghost64/better-whisper',
    cloneCmd: 'git clone https://github.com/Hackedghost64/better-whisper.git',
    stack: ['Kotlin', 'Android', 'Phonon-2', 'FastConformer-TDT'],
    summary:
      'Android-only offline dictation app with a floating "Flow" bubble that transcribes speech locally using Phonon-2 and injects clean text into any active input field.',
    facts: [
      '~164 MB Phonon-2 FastConformer-TDT model (non-autoregressive, avoids Whisper repetition loops)',
      '100% on-device inference — zero audio leaves the phone',
      'Floating overlay trigger works across any Android app'
    ],
    image: `${base}assets/better-whisper-card.svg`,
    imageAlt: 'better-whisper offline Android Phonon-2 speech recognition card'
  },
  {
    id: 'paper-swipe',
    category: 'Media & Mobile',
    title: 'paper-swipe & mobile apps',
    subtitle: 'Flutter PDF reader, news & card game',
    repo: 'https://github.com/Hackedghost64/paper-swipe',
    cloneCmd: 'git clone https://github.com/Hackedghost64/paper-swipe.git',
    stack: ['Dart', 'Flutter'],
    summary:
      'Minimalist Flutter apps built for fast, distraction-free mobile reading and offline resilience: PaperSwipe (PDF-to-swipeable e-book), perfect_news, and bluff-war.',
    facts: [
      'PaperSwipe renders PDF page-1 covers as a tactile shelf with horizontal swipe reading',
      'perfect_news & bluff-war built with predictable state management and poor-network caching',
      'Zero bloated toolbars or ad-SDK clutter'
    ],
    image: `${base}assets/paper-swipe-card.svg`,
    imageAlt: 'PaperSwipe Flutter e-book shelf and swipe reader'
  }
];

export const SHIP_LOG = [
  { repo: 'neocortex', lang: 'Python', date: '2026-11', note: 'PEFT LoRA continual learning harness' },
  { repo: 'arch-sidecar', lang: 'Python', date: '2026-11', note: '119 tests, AST + MCP co-processor' },
  { repo: 'book-understanding-short', lang: 'TypeScript', date: '2026-11', note: 'Structured book analysis tool' },
  { repo: 'anime-cli', lang: 'Kotlin', date: '2026-11', note: 'C99 / Python / Compose mpv streamer' },
  { repo: 'better-whisper', lang: 'Kotlin', date: '2026-10', note: '164MB Phonon-2 offline Android ASR' },
  { repo: 'paper-swipe', lang: 'Dart', date: '2026-10', note: 'Minimalist PDF swipe e-book reader' }
];

export const STACK_ITEMS = [
  'Python',
  'Kotlin',
  'Dart / Flutter',
  'C99 / C++',
  'TypeScript',
  'Rust',
  'React / Vite',
  'Linux'
];

export const PRINCIPLES_ITEMS = [
  'AST checks > blind diffs',
  'Direct APIs > scrapers',
  'Offline inference first',
  'Small process footprint'
];
