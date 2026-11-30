// All site copy lives here. Source of truth: the blog's about.md
// (github.com/1410822048/jackieblog.github.io/blob/master/src/content/about.md)
// plus education/awards carried over from the old abouthenrs.netlify.app site.
// Rule: describe work projects generically — never name internal systems, products or URLs.

import tripmate from '../assets/projects/tripmate.webp';
import binaryOpposition from '../assets/projects/binary-opposition.webp';
import yolov8Captcha from '../assets/projects/yolov8-captcha.webp';

export const profile = {
  name: 'Jackie',
  nameZh: '張傑翔',
  handle: 'HenRs',
  role: 'Full-Stack Engineer',
  tagline:
    'Full-stack engineer at the Artificial Intelligence Center of Chung Shan Medical University Hospital, building medical AI platforms end to end.',
  about: [
    "I work on the hospital's medical AI platforms across the whole stack: the front end, the BFF layer, back-end APIs and containerized deployment.",
    'Outside work I keep shipping side projects, from games and MERN full-stack apps to serverless bots and PWAs.',
  ],
  email: 'jackie26811859@gmail.com',
  links: {
    github: 'https://github.com/1410822048',
    discord: 'https://discordapp.com/users/542600173986250762',
    blog: 'https://jackieblog.vercel.app',
  },
};

export const experience = [
  {
    company: 'Chung Shan Medical University Hospital — Artificial Intelligence Center',
    companyZh: '中山醫學大學附設醫院 人工智慧中心',
    title: 'Full-Stack Engineer',
    period: 'Mar 2025 – Present',
    // Grouped by layer of the stack, top to bottom.
    layers: [
      {
        layer: 'Interface',
        items: [
          {
            name: 'AI agent configuration UI',
            text: 'Vue 3 + Vite, Pinia and PrimeVue, embedded in the main platform via iframe; connects to hospital HIS data sources, task scheduling and permission sharing.',
          },
          {
            name: 'Clinical workflow platform front end',
            text: 'Nuxt 4 (SSR, modular monolith with Nuxt Layers) and Vuetify, OAuth 2.1 / OIDC sign-in, with voice-driven form filling and a form designer.',
          },
        ],
      },
      {
        layer: 'Services',
        items: [
          {
            name: 'Medical AI assistant platform',
            text: 'Django (ASGI) and Django REST Framework, integrating multiple LLM providers (Azure OpenAI, Anthropic Claude, Ollama), with Azure AD single sign-on, Power BI Embedded reports and Redis sessions.',
          },
          {
            name: 'File management BFF (Backend-for-Frontend)',
            text: 'NestJS + TypeScript with type-safe downstream calls generated from OpenAPI, Redis caching and JWT auth; Vitest unit and E2E tests; deployed with Helm.',
          },
          {
            name: 'AI agent microservices & API middle layer',
            text: 'FastAPI and Django Channels, aggregating data from multiple downstream APIs.',
          },
        ],
      },
      {
        layer: 'Operations',
        items: [
      {
        name: 'Microservice health monitoring',
        text: 'Scheduled synthetic monitoring that probes ~50 service endpoints behind the API gateway, judges health from response status and connection errors, and alerts the team automatically.',
      },
      {
        name: 'Containers & delivery',
        text: 'Docker and docker-bake multi-image builds, deployed to Kubernetes with versioned releases and rolling updates through Rancher, on a GitHub pull-request workflow.',
      },
        ],
      },
    ],
  },
];

export const skills = [
  { group: 'Front end', items: ['TypeScript', 'JavaScript', 'Vue 3', 'Nuxt 4', 'React 19', 'Next.js', 'Vite', 'Pinia', 'Vuetify', 'PrimeVue', 'Tailwind CSS', 'PWA'] },
  { group: 'Data & state', items: ['TanStack Query', 'Zustand', 'Zod'] },
  { group: 'Back end', items: ['Python', 'Django', 'FastAPI', 'Node.js', 'NestJS', 'Express.js', 'RESTful API', 'OpenAPI', 'WebSocket', 'BFF architecture'] },
  { group: 'Databases', items: ['SQL Server', 'PostgreSQL', 'MongoDB', 'MySQL', 'Oracle', 'Redis', 'Firestore', 'Cloudflare D1'] },
  { group: 'AI', items: ['LLM integration', 'Azure OpenAI', 'Anthropic Claude', 'Ollama', 'Machine Learning', 'Deep Learning', 'YOLOv8'] },
  { group: 'Auth', items: ['OAuth 2.1 / OIDC', 'Azure AD (MSAL)', 'JWT'] },
  { group: 'Cloud & DevOps', items: ['Docker', 'Kubernetes', 'Rancher', 'Helm', 'GitHub Actions', 'Azure', 'Cloudflare Workers', 'Firebase', 'Vercel'] },
  { group: 'Testing', items: ['Vitest', 'Playwright'] },
  { group: 'Also', items: ['Unity (C#)', 'C', 'Git', 'GitHub'] },
];

export type Project = {
  name: string;
  text: string;
  tech: string[];
  links: { label: string; href: string }[];
  note?: string;
  year?: number;
  tone: 'sky' | 'peri' | 'blush' | 'ink' | 'paper';
  // A real visual, or a hand-built mock of the product's own UI (src/components/covers).
  cover: { image: ImageMetadata; alt: string; fit: 'phone' | 'bleed' | 'contain' } | { mock: 'discord' | 'vault' | 'blog'; alt: string };
};

// Order = showcase order; the grid alternates wide/narrow tiles.
export const projects: Project[] = [
  {
    name: 'TripMate',
    text: 'A collaborative trip-planning PWA for traveling with friends — itineraries, bookings, expense splitting and wish lists, with offline support.',
    tech: ['React 19', 'TypeScript', 'TanStack Query', 'Zustand', 'Zod', 'Tailwind CSS 4', 'Firebase', 'Mapbox', 'Workbox', 'Playwright'],
    links: [
      { label: 'Live site', href: 'https://tripmate-2wg.pages.dev/' },
      { label: 'Source', href: 'https://github.com/1410822048/TripPlanner' },
    ],
    tone: 'sky',
    cover: { image: tripmate, alt: 'TripMate itinerary screen showing a five-day Tokyo trip', fit: 'phone' },
  },
  {
    name: 'Binary Opposition',
    text: 'A single-player action-puzzle game for PC about the war between light and shadow — a finalist at Vision Get Wild (game category).',
    tech: ['Unity', 'C#'],
    links: [{ label: 'Write-up', href: 'https://jackieblog.vercel.app/2023/05/01/Vision/' }],
    year: 2023,
    tone: 'ink',
    cover: { image: binaryOpposition, alt: 'Binary Opposition title art: creatures of light and shadow', fit: 'bleed' },
  },
  {
    name: 'YOLOv8 CAPTCHA Recognition',
    text: 'Team project: trained a YOLOv8 model on 6,746 CAPTCHA images across 62 classes, then read CAPTCHAs captured from a live web page.',
    tech: ['Python', 'YOLOv8', 'Machine Learning'],
    links: [{ label: 'Write-up', href: 'https://jackieblog.vercel.app/2023/11/26/YoloV8/' }],
    year: 2023,
    tone: 'peri',
    cover: { image: yolov8Captcha, alt: 'A distorted CAPTCHA with a detection box around each character', fit: 'contain' },
  },
  {
    name: 'Discord To-do & Expense Bot',
    text: 'Manage to-dos and shared expenses right inside Discord with slash commands, buttons and modals — no always-on server needed.',
    tech: ['TypeScript', 'Cloudflare Workers', 'Cloudflare D1', 'Discord HTTP Interactions'],
    links: [],
    note: 'Private repository',
    tone: 'blush',
    cover: { mock: 'discord', alt: 'Discord channel where the bot replies to /待辦 查看 with a shared checklist, buttons and an edit menu' },
  },
  {
    name: 'Personal Game Knowledge Base',
    text: 'A scraping pipeline that merges several guide and data sites into an auto-synced Obsidian vault used as structured input for LLM analysis, plus a local account editor and a custom Obsidian plugin with visual dashboards.',
    tech: ['Python', 'uv', 'BeautifulSoup', 'JSON Schema', 'pytest', 'CI'],
    links: [],
    note: 'Private repository',
    tone: 'ink',
    cover: { mock: 'vault', alt: 'Obsidian vault with numbered topic folders beside an update note listing the sync, test, crawl and publish steps' },
  },
  {
    name: 'Jackie Blog',
    text: 'My personal blog, rebuilt from Hexo to Astro — code highlighting happens at build time and only the essential JS ships to the browser.',
    tech: ['Astro', 'TypeScript'],
    links: [{ label: 'Visit', href: 'https://jackieblog.vercel.app' }],
    tone: 'paper',
    cover: { mock: 'blog', alt: 'Screenshot of a post on the blog: YOLOv8 CAPTCHA recognition, from motivation to results' },
  },
];

export const education = [
  {
    school: 'National Taichung University of Science and Technology',
    schoolZh: '國立臺中科技大學',
    degree: 'B.A., Multimedia Design',
  },
];

export const awards = [
  'Vision Get Wild (放視大賞) — Finalist, Game category',
  "Young Designers' Exhibition (新一代設計展) — Honorable Mention, Game category",
  'Workforce Development Agency AI course — Certificate of Completion',
];

export const certificates = [
  { name: 'Adobe Certified Professional — Photoshop', year: 2021 },
  { name: 'Google Analytics Individual Qualification', year: 2023 },
  { name: 'Computer Hardware Repair, Level C', year: 2016 },
];

export const languages = [
  { name: 'Mandarin Chinese', level: 'Native' },
  { name: 'English', level: 'Upper-intermediate' },
  { name: 'Japanese', level: 'Listening: intermediate · Speaking: basic' },
];
