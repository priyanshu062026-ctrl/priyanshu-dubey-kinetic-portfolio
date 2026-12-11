import aboutWoodcutImg from '../assets/images/about_woodcut_starry_1796270114825.jpg';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  category: 'JOURNEY' | 'FREELANCE';
  period: string;
  watermarkLabel: string;
  roleLines: [string, string];
  organization: string;
  summary: string;
  highlights: string[];
  coreStack: string[];
  deliverables: string[];
}

export interface AboutSlideItem {
  id: string;
  index: string;
  tabLabel: string;
  watermarkLabel: string;
  heading: string;
  intro: string;
  leftColumn: string[];
  rightColumn: string[];
  statement?: string;
  quote?: string;
}

export type MockupStyle =
  | 'infra-grid'
  | 'editorial-photo'
  | 'camera-monolith'
  | 'design-system'
  | 'creator-hub'
  | 'protocol-console';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  year: string;
  role: string;
  client: string;
  summary: string;
  challenge: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  liveUrl: string;
  imagePath?: string;
  mockupStyle: MockupStyle;
  accentTone: 'dark' | 'light';
}

export const PORTFOLIO_ASSETS = {
  heroSilhouette: '/InShot_20261211_213408162.png',
  aboutWoodcut: aboutWoodcutImg,
  aboutSpotlight: '/582886754_1797004002019594.png',
  aboutEditorialPortrait: '/582886754_1797004002019594.png',
  workPridInfra: '/screenshots/prid-infra-showcase.png',
  workPromptX: '/screenshots/promptx-site.png',
  workCatchyWorld: '/screenshots/catchy-world-site.png',
  workWhereIsHumour: '/screenshots/whereishumour-site.png',
  workEduPlatform: '/screenshots/edu-platform-card-cover.png',
  workAlphaGym: '/screenshots/Screenshot%202026-12-12%20003853.png',
} as const;

export const PORTFOLIO_IDENTITY = {
  preloaderTopTag: 'WELCOME',
  preloaderName: 'PRIYANSHU DUBEY',
  preloaderSubTag: 'PORTFOLIO',
  wordmark: 'PRIYANSHU',
  fullName: 'Priyanshu Dubey',
  subtitleTag: 'Portfolio',
  roleTitle: 'Frontend Developer',
  experienceYears: '2 YEARS EXPERIENCE',
  location: 'BASED IN PURULIA, INDIA',
  year: '2026',
  email: 'priyanshu062026@gmail.com',
  infraUrl: 'https://prid-labs.vercel.app/infra',
  heroHeadline: ['EXPLORE MY', 'PORTFOLIO'] as const,
  heroBio:
    'Frontend Developer with 2 years of experience crafting high-performance digital interfaces, motion-led websites, and interactive web applications.',
  disciplines: ['FRONTEND DEV', 'UI/UX SYSTEMS', 'INTERACTIVE WEB'],
  aboutManifesto:
    'TURNING VISIONARY IDEAS INTO SLEEK, IMMERSIVE DIGITAL EXPERIENCES',
  aboutStatus: 'FRONTEND DEVELOPER · 2 YRS EXP · AVAILABLE',
  aboutBioTitle: 'DEDICATION & CRAFT',
  aboutBio:
    'I am Priyanshu Dubey, a Frontend Developer and UI/UX designer based in Purulia, India. Over the past 2 years I have shipped 15+ production web platforms, blending strict typographic discipline with 60fps scroll choreography and scalable React architecture.',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'HOME', href: '#hero' },
  { label: 'ABOUT ME', href: '#about' },
  { label: 'SKILL SET', href: '#experience' },
  { label: 'WORKS', href: '#works' },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'frontend-dev-2024',
    category: 'JOURNEY',
    period: '2024 — 2025',
    watermarkLabel: 'FRONTEND DEVELOPER 2024',
    roleLines: ['FRONTEND', 'DEVELOPER'],
    organization: 'Independent · Core Foundations',
    summary:
      'Architected responsive React and TypeScript interfaces for startups and creators, establishing reusable component primitives, strict accessibility baselines, and sub-second page loads.',
    highlights: [
      'Shipped 15+ production web deployments on Vercel',
      'Built modular TypeScript UI libraries from scratch',
      'Maintained 95+ Core Web Vitals across client builds',
    ],
    coreStack: ['React 19', 'TypeScript', 'Next.js & Vite', 'Tailwind CSS', 'GSAP Motion'],
    deliverables: [
      'Production SPA Architecture',
      'Design Token Systems',
      'Responsive Editorial Sites',
    ],
  },
  {
    id: 'frontend-lead-2025',
    category: 'FREELANCE',
    period: '2025 — 2026',
    watermarkLabel: 'FRONTEND ARCHITECT 2026',
    roleLines: ['FRONTEND LEAD', '& WEB ARCHITECT'],
    organization: 'Freelance & Client Builds',
    summary:
      'Leading frontend direction and bespoke web architecture for clients and creators—engineering kinetic landing pages, interactive portfolios, and WebGL-enhanced brand experiences.',
    highlights: [
      'Shipped full-stack creator showcases and interactive web apps',
      'Led frontend architecture for Catchy World digital presence',
      'Delivered scroll-choreographed portfolios & SaaS frontends',
    ],
    coreStack: ['Three.js & GLSL', 'Lenis + ScrollTrigger', 'Motion', 'Edge Deployments', 'REST APIs'],
    deliverables: [
      'Interactive 3D Showcases',
      'Creator Brand Platforms',
      'High-Conversion Landing Pages',
    ],
  },
];

export const ABOUT_SLIDES: AboutSlideItem[] = [
  {
    id: 'priyanshu-dubey',
    index: '01',
    tabLabel: 'PRIYANSHU DUBEY',
    watermarkLabel: 'PRIYANSHU DUBEY',
    heading: ' I AM PRIYANSHU DUBEY',

    intro:
      'I am Priyanshu Dubey — a high school student, Frontend Developer, and UI/UX designer based in Purulia, India, crafting sleek digital interfaces and kinetic web experiences.',
    leftColumn: [
      'HIGH SCHOOL STUDENT & SELF-TAUGHT DEVELOPER',
      'FRONTEND DEVELOPER & UI/UX DESIGNER',
      'BASED IN PURULIA, INDIA',
    ],
    rightColumn: [
      '2 YEARS OF HANDS-ON WEB DEVELOPMENT',
      '15+ PRODUCTION DEPLOYMENTS SHIPPED',
      'FOCUSED ON UI, MOTION & INTERACTIVE WEB',
    ],
  },
  {
    id: 'frontend-developer',
    index: '02',
    tabLabel: 'FRONTEND DEVELOPER',
    watermarkLabel: 'FRONTEND DEVELOPER',
    heading: 'FRONTEND DEVELOPER',
    intro:
      'I mainly do frontend development — designing the part of the website which the user can see and interact with instead of the server-side work. Below is the list of stuff I do:',
    leftColumn: [
      'DESIGNING WEBSITE LAYOUTS',
      'DESIGNING LANDING PAGES',
      'DEVELOPING AMAZING USER INTERFACES (UI)',
      'DRAFTING USER EXPERIENCE (UX)',
      'BASIC USER AUTHENTICATION INTEGRATION',
    ],
    rightColumn: [
      'BASIC SIMPLE DATABASE INTEGRATION',
      'BASIC WEB AUTOMATIONS',
      'SEO OPTIMIZATION',
      'INTERACTIVE DESIGNS',
    ],
  },
  {
    id: 'skill-set',
    index: '03',
    tabLabel: 'SKILL SET',
    watermarkLabel: 'SKILL SET',
    heading: 'SKILL SET',
    intro:
      'Though I am a high school student I have these skills, and all of my work is built using these:',
    leftColumn: [
      'HTML',
      'JAVASCRIPT',
      'CSS',
      'NEXT.JS FRAMEWORK',
      'FIREBASE / SUPABASE INTEGRATION',
      'AUTHENTICATION INTEGRATION',
    ],
    rightColumn: [
      'AI BOTS INTEGRATION',
      'SPREADSHEET DATA EXPORT',
      'AGENTIC HARNESS',
      'MOTION GRAPHICS',
    ],
  },
  {
    id: 'what-i-can-do',
    index: '04',
    tabLabel: 'WHAT I CAN DO',
    watermarkLabel: 'WHAT I CAN DO',
    heading: 'WHAT I CAN DO',
    intro:
      'End-to-end modern web interfaces, real backend integrations, and scroll-choreographed motion graphics.',
    leftColumn: [
      'FULL-STACK NEXT.JS & REACT WEB APPS',
      'FIREBASE, SUPABASE & AUTH FLOWS',
      'INTERACTIVE MOTION GRAPHICS & SCROLL FX',
    ],
    rightColumn: [
      'CUSTOM AI BOTS & AGENTIC WORKFLOWS',
      'AUTOMATED SPREADSHEET DATA EXPORTS',
      'CLEAN, FAST RESPONSIVE PORTFOLIOS',
    ],
  },
  {
    id: 'what-i-can-not-do',
    index: '05',
    tabLabel: 'WHAT I CAN NOT DO',
    watermarkLabel: 'WHAT I CAN NOT DO',
    heading: 'WHAT I CAN NOT DO',
    intro:
      'Clear boundaries upfront — integrity, craft, and practical delivery over empty hype.',
    leftColumn: [],
    rightColumn: [],
    statement:
      'I am a high school student. I admit that I am a frontend developer, and I can do UI/UX-related work — but what I can’t do is BEING DISHONEST, TELLING LIES TO PARTNERS, CLAIMING SLOP STUFF AS GREAT, or BEND UNDER PRESSURE. That’s what I can’t do. Though I admit I stand no competition with the best AI models or best coders, I have the vision, Manavata, and ethics. When I take up a project, it’s not just a task — it’s MY PROJECT, and I give it everything I have. I may give imperfect results, but I always ensure to give practical results.',
    quote: '“Integrity is doing the right thing, even when no one is watching.”',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'prid-infra-core',
    index: '01',
    title: 'PRID LABS INFRA',
    shortTitle: 'PRID LABS INFRA',
    category: 'Digital Infrastructure · Showcase Hub',
    year: '2026',
    role: 'Founder & Lead Developer',
    client: 'PriD Labs',
    summary:
      'Flagship showcase and AppStore hub for PriD Labs uniting active production web services, developer portals, and Android arcade releases.',
    challenge:
      'Present multiple live web applications, interactive demos, and Android APK releases in a cohesive dark editorial showcase with instant navigation.',
    outcome:
      'Engineered an edge-deployed Next.js & Firebase hub featuring horizontal showcase tracks, live telemetry, and direct APK distribution.',
    metrics: [
      { label: 'Showcases', value: '6 Live' },
      { label: 'AppStore', value: '2 APKs' },
      { label: 'Platform', value: 'PriD v2.4' },
    ],
    stack: ['Next.js', 'TypeScript', 'Firebase', 'Vercel Edge'],
    liveUrl: 'https://prid-labs.vercel.app/infra',
    imagePath: PORTFOLIO_ASSETS.workPridInfra,
    mockupStyle: 'infra-grid',
    accentTone: 'dark',
  },
  {
    id: 'promptx',
    index: '02',
    title: 'PROMPTX',
    shortTitle: 'PROMPTX',
    category: 'AI Prompt Builder · Web App',
    year: '2026',
    role: 'Creator & Frontend Architect',
    client: 'Priyanshu Dubey',
    summary:
      'An advanced, AI-powered prompt construction workspace designed to refine human thought into highly structured, machine-optimized prompt templates using Gemini language processing models.',
    challenge:
      'Turn unstructured user ideas into deterministic, reusable AI prompt architectures without overwhelming non-technical creators.',
    outcome:
      'Shipped a dedicated prompt crafting dashboard with Gemini 2.5 Flash-Lite integration, prompt history tracking, and instant template generation.',
    metrics: [
      { label: 'Training Set', value: '10,000+' },
      { label: 'Engine', value: 'Gemini 2.5' },
      { label: 'Hosting', value: 'Netlify' },
    ],
    stack: ['React', 'Gemini 2.5 Flash-Lite', 'Prompt Craft', 'Netlify'],
    liveUrl: 'https://promptx-build.netlify.app/',
    imagePath: PORTFOLIO_ASSETS.workPromptX,
    mockupStyle: 'protocol-console',
    accentTone: 'dark',
  },
  {
    id: 'catchy-world',
    index: '03',
    title: 'CATCHY WORLD',
    shortTitle: 'CATCHY WORLD',
    category: 'Social Media Management · Agency',
    year: '2025',
    role: 'Tech Lead & Website Designer',
    client: 'Catchy World Collective',
    summary:
      'Digital management and creative agency website crafted for Catchy World — curating, crafting, and scaling creator content, video editing, and channel analytics.',
    challenge:
      'Unify diverse creative services — content creation, video production, and growth analytics — into one crisp, high-converting agency interface.',
    outcome:
      'Delivered a responsive brand platform with kinetic media collages, clear service breakdowns, and direct client onboarding deployed on Vercel.',
    metrics: [
      { label: 'Scope', value: 'Full Agency' },
      { label: 'Services', value: 'Content + Web' },
      { label: 'Deploy', value: 'Vercel' },
    ],
    stack: ['React', 'Tailwind CSS', 'Motion', 'Design Systems'],
    liveUrl: 'https://catchy-world.vercel.app/',
    imagePath: PORTFOLIO_ASSETS.workCatchyWorld,
    mockupStyle: 'creator-hub',
    accentTone: 'light',
  },
  {
    id: 'where-is-humour',
    index: '04',
    title: 'WHERE IS HUMOUR',
    shortTitle: 'WHERE IS HUMOUR',
    category: 'Interactive Comedy · Reality Portal',
    year: '2026',
    role: 'Frontend Developer & Motion',
    client: 'Where Is Humour',
    summary:
      'An interactive digital comedy experience and audition portal for West Bengal’s comedy reality show, charting humorous expressions, notices, rules, and responsive browser flows.',
    challenge:
      'Capture the high-energy personality of a live comedy competition while keeping audition notices, rules, and applications effortless on mobile and desktop.',
    outcome:
      'Built a high-contrast editorial portal with bold typographic hierarchy, structured audition guidelines, and fast Netlify edge delivery.',
    metrics: [
      { label: 'Auditions', value: 'Live Portal' },
      { label: 'Modules', value: '5 Sections' },
      { label: 'Hosting', value: 'Netlify' },
    ],
    stack: ['React', 'Responsive UI', 'Interactive Flows', 'Netlify'],
    liveUrl: 'https://whereishumour.netlify.app/',
    imagePath: PORTFOLIO_ASSETS.workWhereIsHumour,
    mockupStyle: 'editorial-photo',
    accentTone: 'dark',
  },
  {
    id: 'educational-platform',
    index: '05',
    title: 'PAPER ED · EDTECH',
    shortTitle: 'PAPER ED · EDTECH',
    category: 'EdTech · Learning Ecosystem',
    year: '2026',
    role: 'Frontend Systems Engineer',
    client: 'Personal Showcase',
    summary:
      'Next-generation interactive learning ecosystem providing intuitive web-based education tools, JEE/NEET live class discovery, and skill mastery modules.',
    challenge:
      'Organize dense academic programs, faculty profiles, student results, and free resources into an approachable interface for students across India.',
    outcome:
      'Crafted a clean conversion-focused learning storefront featuring clear program navigation, resource hubs, and trust metrics.',
    metrics: [
      { label: 'Students', value: '50K+ Reach' },
      { label: 'Faculty', value: '200+ Mentors' },
      { label: 'Rating', value: '4.9 ★' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'EdTech UI'],
    liveUrl: 'https://prid-labs.vercel.app/infra',
    imagePath: PORTFOLIO_ASSETS.workEduPlatform,
    mockupStyle: 'design-system',
    accentTone: 'light',
  },
  {
    id: 'alpha-gym-fitness',
    index: '06',
    title: 'ALPHA GYM & FITNESS',
    shortTitle: 'ALPHA GYM',
    category: 'Strength & Conditioning · Web Platform',
    year: '2026',
    role: 'Frontend Developer & UI Designer',
    client: 'Alpha Gym & Fitness Centre',
    summary:
      'High-impact dark editorial fitness web platform for Alpha Gym & Fitness Centre in Adra, Purulia — showcasing facilities, structured conditioning programs, trainers, pricing, and membership onboarding.',
    challenge:
      'Present gym facilities, coaching schedules, transparent pricing, and verified local trust signals in a bold, fast-loading interface built for mobile and desktop visitors.',
    outcome:
      'Built and deployed a conversion-focused Vercel web platform highlighting calibrated strength programs, trainer profiles, live timings, and instant membership inquiry flows.',
    metrics: [
      { label: 'Google Rating', value: '4.9 / 5.0' },
      { label: 'Location', value: 'Adra, Purulia' },
      { label: 'Deploy', value: 'Vercel' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://gym-basic-eight.vercel.app/',
    imagePath: PORTFOLIO_ASSETS.workAlphaGym,
    mockupStyle: 'camera-monolith',
    accentTone: 'dark',
  },
];
