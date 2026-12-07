export const PROFILE = {
  name: 'Divyam Gupta',
  initials: 'dg',
  handle: 'Hackedghost64',
  email: 'divyambkp06@gmail.com',
  githubUrl: 'https://github.com/Hackedghost64',
  tagline:
    'Solo developer from India, four years in. I ship AI agent tooling, offline mobile apps and streaming infrastructure — working with agents, not around them.',
  meta: [
    { label: 'Based in', value: 'India · IST' },
    { label: 'Open source', value: '19 public repos' },
    { label: 'Focus', value: 'AI tooling, mobile, streaming' },
    { label: 'Building now', value: 'Devrith & MovieBox' }
  ],
  terminalSessions: [
    {
      title: 'devrith — zsh',
      cmd: 'devrith analyze ./src',
      steps: [
        { text: '→ building syntax tree', tone: 'muted' },
        { text: 'safe refactors queued', prefix: '✓', tone: 'accent' }
      ]
    },
    {
      title: 'arch-sidecar — zsh',
      cmd: 'arch-sidecar check guard.py',
      steps: [
        { text: '→ verifying scope & imports', tone: 'muted' },
        { text: '119/119 tests pass (<15ms)', prefix: '✓', tone: 'accent' }
      ]
    },
    {
      title: 'anime-cli — zsh',
      cmd: 'anime-cli play --quality 1080p',
      steps: [
        { text: '→ resolving mobile REST API', tone: 'muted' },
        { text: 'mpv IPC stream attached', prefix: '✓', tone: 'accent' }
      ]
    }
  ]
};

export const FEATURED_PROJECT = {
  id: 'arch-sidecar',
  kicker: 'Featured',
  title: 'Devrith',
  subtitle: 'Hackedghost64/arch-sidecar · AST Control Plane & MCP Server',
  tags: ['Dev tooling', 'MCP server'],
  description:
    'An AST-based code analysis and refactoring engine built for AI coding agents, so they edit structure instead of guessing at strings.',
  ctaLabel: 'Read the case study',
  repo: 'https://github.com/Hackedghost64/arch-sidecar',
  caseStudyUrl: 'https://github.com/Hackedghost64/arch-sidecar/blob/main/CASE_STUDY.md',
  cloneCmd: 'git clone https://github.com/Hackedghost64/arch-sidecar.git',
  stack: ['Python 3.9+', 'Python AST', 'MCP Server', 'Polyglot Digest (6 langs)', 'Docker'],
  facts: [
    '70% fewer agent tool calls and 40% faster completions across 37,005 LOC benchmarks',
    'Sub-15ms static preflight detecting undefined symbols, scope leaks, and circular import cycles',
    '119 passing tests with automated transactional rollback when decoupling hits circular hazards',
    'Sub-100ms architectural digest for Python, TypeScript/JS, Go, Rust, Dart, and Java/Kotlin'
  ],
  astFile: 'fetchUser.ts',
  astNodes: [
    { id: 'program', indent: 0, label: 'Program', tag: 'ROOT' },
    { id: 'func', indent: 1, label: 'FunctionDecl   fetchUser', tag: 'SYMBOL' },
    { id: 'param', indent: 2, label: 'Param   id', tag: 'ARG' },
    { id: 'ret', indent: 2, label: 'ReturnStmt', tag: 'EXIT' },
    { id: 'call', indent: 3, label: 'CallExpr   db.query', tag: 'REFACTOR', defaultActive: true }
  ]
};

export const PROJECTS = [
  {
    id: 'neocortex',
    kicker: '02 · AI research',
    title: 'neocortex',
    subtitle: 'Test-gated continual learning harness',
    description:
      'Continual learning sandbox for small language models with multi-slot PEFT LoRA routing (r=8) and homeostatic loop control.',
    tags: ['Python', 'PEFT LoRA'],
    repo: 'https://github.com/Hackedghost64/neocortex',
    cloneCmd: 'git clone https://github.com/Hackedghost64/neocortex.git',
    stack: ['Python', 'PEFT LoRA', 'pytest', 'Docker', 'SQLite', 'Qwen2 / SmolLM2'],
    visualType: 'bars',
    visualHeader: { left: 'LoRA slots · r=8', right: 'pytest gated' },
    bars: [
      { height: 40, accent: false },
      { height: 64, accent: false },
      { height: 52, accent: false },
      { height: 88, accent: false },
      { height: 72, accent: false },
      { height: 110, accent: false },
      { height: 96, accent: false },
      { height: 70, accent: false },
      { height: 124, accent: false },
      { height: 150, accent: true },
      { height: 118, accent: false },
      { height: 92, accent: false },
      { height: 136, accent: false },
      { height: 172, accent: true },
      { height: 140, accent: false },
      { height: 104, accent: false },
      { height: 86, accent: false },
      { height: 120, accent: false },
      { height: 98, accent: false },
      { height: 146, accent: false },
      { height: 128, accent: false },
      { height: 160, accent: true },
      { height: 112, accent: false },
      { height: 90, accent: false }
    ],
    facts: [
      'Multi-slot SQLite-indexed PEFT LoRA bank routed by cosine similarity (>= 0.75) to isolate skills',
      'Homeostatic controller tracking Dopamine, Cortisol, and Adenosine signals in [0.0, 1.0]',
      'Only trajectories passing the subprocess or Docker pytest gate enter sleep consolidation'
    ]
  },
  {
    id: 'anime-cli',
    kicker: '03 · Open source',
    title: 'anime-cli',
    subtitle: 'C99 binary, Python hub & Shinsei Android app',
    description:
      'A terminal streamer for anime, plus Shinsei Anime, the standalone Jetpack Compose Android app that grew out of it.',
    tags: ['CLI', 'Android'],
    repo: 'https://github.com/Hackedghost64/anime-cli',
    cloneCmd: 'git clone https://github.com/Hackedghost64/anime-cli.git',
    stack: ['C99', 'Python 3.10+', 'Kotlin', 'Jetpack Compose', 'FastAPI', 'mpv IPC'],
    visualType: 'terminal',
    visualHeader: { left: 'anime-cli', right: 'Streaming' },
    terminalVisual: {
      cmd: 'anime-cli play --quality 1080p',
      status: 'episode 12 / 28',
      progress: 0.62
    },
    facts: [
      'Queries private mobile JSON REST APIs directly — immune to Cloudflare and brittle HTML scrapers',
      'anime-lite C99 binary achieves ~3.8ms cold startup with ~4 MB RSS and native fzf selection',
      'Shared config across terminal CLI, FastAPI Web PWA with AniSkip, and Jetpack Compose mobile app'
    ]
  },
  {
    id: 'next-toppers_desktop',
    kicker: '04 · Desktop & proxy',
    title: 'next-toppers',
    subtitle: 'AES-128 stream proxy & Linux Electron client',
    description:
      'Native Linux desktop client with an integrated local proxy for VideoCrypt AES-128 decrypted HLS playback and OTP auth.',
    tags: ['Electron', 'AES-128'],
    repo: 'https://github.com/Hackedghost64/next-toppers_desktop',
    cloneCmd: 'git clone https://github.com/Hackedghost64/next-toppers_desktop.git',
    stack: ['JavaScript', 'Electron', 'AES-128 HLS Proxy', 'Linux (Wayland / X11)', 'PDF Viewer'],
    visualType: 'rings',
    visualHeader: { left: 'AES-128 proxy · Local isolation' },
    facts: [
      'Integrated local low-latency HTTP proxy decrypting VideoCrypt AES-128 HLS streams in real time',
      'Automated SMS OTP login with persistent sessions and integrated PDF / DPP notes downloader',
      'Native Linux desktop registration for GNOME/KDE with Wayland and X11 support'
    ]
  },
  {
    id: 'better-whisper',
    kicker: '05 · Voice & mobile',
    title: 'better-whisper',
    subtitle: 'Offline on-device Android dictation',
    description:
      'On-device Android dictation with a floating Flow bubble powered by Phonon-2 (164 MB) and a Rust C-ABI cleaner.',
    tags: ['Kotlin', 'Rust'],
    repo: 'https://github.com/Hackedghost64/better-whisper',
    cloneCmd: 'git clone https://github.com/Hackedghost64/better-whisper.git',
    stack: ['Kotlin', 'Rust FFI (C-ABI)', 'Android NDK', 'Phonon-2 ASR', 'Jetpack Compose'],
    visualType: 'waveform',
    visualHeader: { left: 'Phonon-2 · 164MB', right: '● On-device  16kHz' },
    waveform: [
      { height: 12, accent: false },
      { height: 24, accent: false },
      { height: 40, accent: false },
      { height: 64, accent: false },
      { height: 40, accent: false },
      { height: 88, accent: true },
      { height: 52, accent: false },
      { height: 28, accent: false },
      { height: 72, accent: false },
      { height: 96, accent: true },
      { height: 60, accent: false },
      { height: 36, accent: false },
      { height: 80, accent: false },
      { height: 48, accent: false },
      { height: 20, accent: true },
      { height: 56, accent: false },
      { height: 84, accent: true },
      { height: 44, accent: false },
      { height: 24, accent: false },
      { height: 14, accent: false },
      { height: 34, accent: false },
      { height: 62, accent: false },
      { height: 30, accent: false },
      { height: 16, accent: false },
      { height: 44, accent: false },
      { height: 70, accent: false }
    ],
    facts: [
      '~164 MB non-autoregressive Phonon-2 FastConformer-TDT via libphonon.so JNI bridge — avoids repetition loops',
      '100% offline Android inference capturing 16 kHz PCM audio with zero network transmission',
      'Rust C-ABI text-cleaning engine removes fillers and stutters before accessibility text injection'
    ]
  }
];

export const ALL_REPOS = [
  {
    name: 'movie-app',
    lang: 'Dart · Python · Kotlin',
    pushed: '2026-12',
    summary: 'MovieBox monorepo: Flutter Android/TV 10-foot UI client, FastAPI gateway proxy, and Textual TUI (mbx).',
    url: 'https://github.com/Hackedghost64/movie-app'
  },
  {
    name: 'arch-sidecar',
    lang: 'Python',
    pushed: '2026-11',
    summary: 'Devrith: AST architectural control plane, <15ms preflight checks, and MCP server (119 passing tests).',
    url: 'https://github.com/Hackedghost64/arch-sidecar'
  },
  {
    name: 'anime-cli',
    lang: 'C99 · Python · Kotlin',
    pushed: '2026-11',
    summary: 'Direct-API anime CLI (anime-lite C99), Python FastAPI hub with AniSkip, and Shinsei Android app.',
    url: 'https://github.com/Hackedghost64/anime-cli'
  },
  {
    name: 'neocortex',
    lang: 'Python · Docker',
    pushed: '2026-11',
    summary: 'Test-gated continual learning harness with multi-slot PEFT LoRA routing and homeostatic loop control.',
    url: 'https://github.com/Hackedghost64/neocortex'
  },
  {
    name: 'next-toppers_desktop',
    lang: 'JavaScript · Electron',
    pushed: '2026-11',
    summary: 'Native Linux desktop client with VideoCrypt AES-128 local proxy decryption and in-app PDF reader.',
    url: 'https://github.com/Hackedghost64/next-toppers_desktop'
  },
  {
    name: 'book-understanding-short',
    lang: 'TypeScript · Remotion',
    pushed: '2026-11',
    summary: 'Programmatic 3D video generator built with Remotion, Three.js, and React Three Fiber.',
    url: 'https://github.com/Hackedghost64/book-understanding-short'
  },
  {
    name: 'better-whisper',
    lang: 'Kotlin · Rust · C',
    pushed: '2026-10',
    summary: 'Offline Android dictation with floating Flow bubble, 164 MB Phonon-2 ASR, and Rust C-ABI cleaner.',
    url: 'https://github.com/Hackedghost64/better-whisper'
  },
  {
    name: 'paper-swipe',
    lang: 'Dart · Flutter',
    pushed: '2026-10',
    summary: 'Distraction-free Flutter PDF-to-e-book swipe reader with page-1 shelf covers and night inversion.',
    url: 'https://github.com/Hackedghost64/paper-swipe'
  },
  {
    name: 'qr-app',
    lang: 'Kotlin · Compose',
    pushed: '2026-10',
    summary: 'Material 3 Jetpack Compose QR studio supporting custom finder shapes, logo badges, and 4K export.',
    url: 'https://github.com/Hackedghost64/qr-app'
  },
  {
    name: 'veyra',
    lang: 'Kotlin · Compose',
    pushed: '2026-10',
    summary: 'Native Android application built with Kotlin, Jetpack Compose, KSP, and Kotlin Serialization.',
    url: 'https://github.com/Hackedghost64/veyra'
  },
  {
    name: 'gupta-traders',
    lang: 'TypeScript · Vite',
    pushed: '2026-10',
    summary: 'Localized storefront web app with JSON inventory grid, Tailwind styling, and GSAP intro choreography.',
    url: 'https://github.com/Hackedghost64/gupta-traders'
  },
  {
    name: 'ML-lab',
    lang: 'Python · FastAPI',
    pushed: '2026-07',
    summary: 'ModelSmith: 8-stage natural-language-to-LoRA/GGUF compiler with MinHash dataset builder and web UI.',
    url: 'https://github.com/Hackedghost64/ML-lab'
  },
  {
    name: 'Whatsapp-puppeteer',
    lang: 'JavaScript · Flutter',
    pushed: '2026-06',
    summary: 'Low-RAM Linux Puppeteer bulk messaging engine with SQLite dead-letter queue and Flutter admin client.',
    url: 'https://github.com/Hackedghost64/Whatsapp-puppeteer'
  },
  {
    name: 'bluff-war',
    lang: 'Dart · Flutter',
    pushed: '2026-05',
    summary: 'Zero-internet P2P multiplayer card game over Bluetooth & Wi-Fi Direct via Google Nearby Connections.',
    url: 'https://github.com/Hackedghost64/bluff-war'
  },
  {
    name: 'perfect_news',
    lang: 'Dart · Python',
    pushed: '2026-05',
    summary: 'WireNews: decoupled async Python RSS ingestion worker pushing to Firebase RTDB for Flutter clients.',
    url: 'https://github.com/Hackedghost64/perfect_news'
  },
  {
    name: 'news_channels',
    lang: 'Dart · Flutter',
    pushed: '2026-05',
    summary: 'NewsTV: cross-platform live HLS news streaming app built with media_kit and resilient local fallbacks.',
    url: 'https://github.com/Hackedghost64/news_channels'
  }
];

export const STACK_GROUPS = [
  {
    label: 'Languages',
    items: ['Python', 'Kotlin', 'Dart', 'TypeScript / JS', 'C / C++', 'Rust']
  },
  {
    label: 'Mobile & Desktop',
    items: ['Android', 'Jetpack Compose', 'Flutter', 'Android NDK / JNI', 'Electron']
  },
  {
    label: 'AI & Speech',
    items: ['MCP & AST tooling', 'PEFT LoRA', 'Phonon-2 ASR', 'GGUF / Ollama', 'AI coding agents']
  },
  {
    label: 'Infrastructure',
    items: ['Docker', 'FastAPI', 'Puppeteer & SQLite', 'Firebase', 'GitHub Actions CI']
  },
  {
    label: 'Web & Streaming',
    items: ['React / Vite', 'HLS & mpv IPC', 'Remotion / Three.js', 'GSAP / Motion']
  }
];

export const WORK_STEPS = [
  {
    number: '01',
    title: 'Direct',
    description: 'I set the outcome and the architecture, then brief AI agents to write the code.'
  },
  {
    number: '02',
    title: 'Review',
    description: 'I read what comes back, spot backend problems early, and steer until it’s right.'
  },
  {
    number: '03',
    title: 'Ship',
    description: 'One person, end to end. No handoffs, no waiting, and a working build at every step.'
  }
];
