export type ProjectCategory =
  | 'ALL'
  | 'ON-DEVICE & WASM'
  | 'AI & SYSTEMS'
  | 'FULL-STACK'
  | 'UTILITIES';

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  categoryTags: Exclude<ProjectCategory, 'ALL'>[];
  primaryTag: string;
  year: string;
  statusLabel?: string;
  spotlight?: boolean;
  image?: string;
  imageFrameStyle?: 'raw-bezel' | 'studio';
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
  languageBreakdown?: { name: string; percent: number; color: string }[];
  liveUrl?: string;
  githubUrl?: string;
  isPrivateRepo?: boolean;
  teamNote?: string;
}

export interface JourneyStage {
  id: string;
  stageNum: string;
  period: string;
  shortTitle: string;
  category: string;
  title: string;
  institution: string;
  location: string;
  summary: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  credentials?: {
    title: string;
    issuer: string;
    date: string;
    verifyUrl?: string;
  }[];
  tech: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issuedOn: string;
  category: string;
  previewImage: string;
  pdfUrl: string;
  downloadName: string;
  verifyUrl: string;
}

export interface TechNode {
  id: string;
  name: string;
  category: 'LANGUAGES' | 'FRONTEND & 3D' | 'SYSTEMS & AI' | 'CLOUD & TOOLS';
  usage: string;
  accent: string;
  x: number;
  y: number;
  delay: number;
}

export const PROFILE = {
  brand: 'piyush.dev',
  name: 'Piyush Gupta',
  role: 'Full-Stack & AI Systems Builder',
  degree: 'B.Sc. Computer Science (SYCS)',
  college: 'BNN College, Bhiwandi',
  campusLocation: 'Dhamankar Naka, Bhiwandi, Thane, Maharashtra, India',
  shortLocation: 'Bhiwandi / Mumbai, IN',
  academicTimeline: '2025 – Ongoing (2028 Expected)',
  email: 'piyushgupta122006@gmail.com',
  phone: '+91 8928867564',
  phoneHref: 'tel:+918928867564',
  photoUrl: '/assets/profile-piyush.jpg',
  resumeUrl: '/assets/Piyush_Gupta_Resume.pdf',
  resumeFileName: 'Piyush_Gupta_Resume.pdf',
  sgpa: [
    { sem: 'Sem 1 (FYCS)', score: '7.09' },
    { sem: 'Sem 2 (FYCS)', score: '7.27' },
    { sem: 'Sem 3 (SYCS)', score: '7.73' },
  ],
  socials: [
    {
      name: 'GitHub',
      handle: '@piyushgupta122006-design',
      url: 'https://github.com/piyushgupta122006-design',
    },
    {
      name: 'LinkedIn',
      handle: 'Piyush Gupta',
      url: 'https://www.linkedin.com/in/piyush-gupta-377694335/',
    },
    {
      name: 'Vercel',
      handle: 'Live Deployments',
      url: 'https://vercel.com/piyush-guptas-projects-b1f6f8f9',
    },
    {
      name: 'YouTube',
      handle: '@SigmaHaddi-n5k',
      url: 'https://www.youtube.com/@SigmaHaddi-n5k',
    },
    {
      name: 'Instagram',
      handle: '@gpiyush66',
      url: 'https://www.instagram.com/gpiyush66/',
    },
  ],
};

export const ABOUT_PILLARS = [
  {
    num: '01',
    tag: 'ON-DEVICE WASM',
    title: 'Client-Side & Private',
    description:
      'Architecting zero-upload browser studios with WebAssembly, ONNX Vision, P2P Drop, and IndexedDB — powering 29+ FlashCrush utilities locally.',
  },
  {
    num: '02',
    tag: 'FULL-STACK PLATFORMS',
    title: 'Production Web Systems',
    description:
      'Building scalable React, TypeScript, FastAPI, Docker, and Firebase apps on Vercel & Render — shipping KavachScan (40/40 tests) and co-shipping Study Hub for 107+ peers.',
  },
  {
    num: '03',
    tag: 'SYSTEM AI & ANALYTICS',
    title: 'Telemetry & Automation',
    description:
      'Developing Kairo AI (Python 77.8% / TypeScript 18.8%) for desktop CPU, RAM & reminder intelligence alongside StressSense cognitive well-being analysis.',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'ALL',
  'ON-DEVICE & WASM',
  'AI & SYSTEMS',
  'FULL-STACK',
  'UTILITIES',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'flashcrush',
    num: '01',
    title: 'FlashCrush File Studio',
    subtitle: '100% Client-Side File Suite • 29 Browser Tools + P2P Drop',
    categoryTags: ['ON-DEVICE & WASM', 'FULL-STACK'],
    primaryTag: 'ON-DEVICE & WASM',
    year: '2026',
    statusLabel: 'FLAGSHIP SOLO BUILD',
    spotlight: true,
    image: '/assets/projects/flashcrush-ui-latest.png',
    imageFrameStyle: 'raw-bezel',
    description:
      'Zero-upload, 100% private in-browser file studio running 29 integrated tools — including 15 PDF tools, 5 image tools, 9 AI & utility modules, vector PDF editing, ONNX background removal, Tesseract OCR, and direct P2P Drop.',
    highlights: [
      '29+ client-side tools executed directly in-memory via WebAssembly',
      'Zero server uploads — files never leave the user device',
      'Offline PWA support with IndexedDB history and P2P transfer',
    ],
    metrics: [
      { label: 'Active Suite', value: '29 Tools' },
      { label: 'Privacy', value: '100% Local' },
      { label: 'Upload Latency', value: '0 ms' },
    ],
    techStack: ['React 19', 'TypeScript', 'WebAssembly', 'ONNX AI', 'Tesseract OCR', 'P2P Drop', 'PWA'],
    liveUrl: 'https://piyush-flash-crush-files.vercel.app/',
    githubUrl: 'https://github.com/piyushgupta122006-design/flash-crush-files',
  },
  {
    id: 'kavachscan',
    num: '02',
    title: 'KavachScan',
    subtitle: 'Pre-Click Fraud & Malware Triage • UPI QR, URL & APK Static Analyzer',
    categoryTags: ['AI & SYSTEMS', 'FULL-STACK'],
    primaryTag: 'SECURITY & SYSTEMS',
    year: '2026',
    statusLabel: 'FLAGSHIP LIVE BUILD',
    spotlight: true,
    image: '/assets/projects/kavachscan-ui-latest.png',
    imageFrameStyle: 'raw-bezel',
    description:
      'Pre-click Indian scam & malware risk triage platform combining UPI QR/intent forensics, URL phishing/redirect/SSRF inspection (top-30 Indian brands + WHOIS), and zero-extraction Android APK static analysis (manifest + DEX) under a unified 0–100 JSON risk schema.',
    highlights: [
      'Dual-mode cloud architecture: local SQLite or stateless Render mode with browser localStorage & X-Kavach-Stateless',
      'Built-in hardening: SSRF IP/redirect guard (10 hops), ZIP-bomb & streaming APK caps, proxy-aware rate limiter',
      'Offline Demo Replay Mode with 6 Indian scam presets for 0ms cold-start walkthroughs & 40/40 passing unit tests',
    ],
    metrics: [
      { label: 'Test Suite', value: '40/40 Pass' },
      { label: 'Scanners', value: '3 Engines' },
      { label: 'Demo Presets', value: '6 Offline' },
    ],
    techStack: ['FastAPI', 'React 19', 'Vite', 'Docker', 'pyaxmlparser', 'httpx', 'rapidfuzz', 'Vercel', 'Render'],
    liveUrl: 'https://kavachscan.vercel.app',
    githubUrl: 'https://github.com/piyushgupta122006-design/KavachScan',
  },
  {
    id: 'studyhub',
    num: '03',
    title: 'BNN CS Study Hub',
    subtitle: 'Academic Portal & Digital Vault • 107+ Active CS Students',
    categoryTags: ['FULL-STACK'],
    primaryTag: 'FULL-STACK',
    year: '2025–2026',
    statusLabel: 'LIVE IN PRODUCTION',
    image: '/assets/projects/studyhub-enhanced.jpg',
    imageFrameStyle: 'studio',
    teamNote: 'Team: Rishikesh Sahu (Lead) • Piyush Gupta (Co-Dev)',
    description:
      'Centralized academic portal built for Mumbai University B.Sc. Computer Science undergraduates at BNN College. Organizes Semester 1 to Semester 4 syllabus notes, practicals, PYQs, and Assignment AI.',
    highlights: [
      'Adopted by 107+ CS undergraduates across 4 semesters',
      'Real-time Firestore analytics, views/download counters & bookmarks',
      'Integrated Assignment AI assistant and instant in-browser PDF viewer',
    ],
    metrics: [
      { label: 'Adoption', value: '107+ Peers' },
      { label: 'Coverage', value: 'Sem 1–4' },
      { label: 'Backend', value: 'Firebase' },
    ],
    techStack: ['React 19', 'TypeScript', 'Firebase Firestore', 'Firebase Auth', 'Tailwind CSS', 'Assignment AI'],
    liveUrl: 'https://fycs-study-hub.vercel.app/',
  },
  {
    id: 'kairo-ai',
    num: '04',
    title: 'Kairo AI Assistant',
    subtitle: 'Desktop-First System Telemetry & Intelligent Assistant',
    categoryTags: ['AI & SYSTEMS'],
    primaryTag: 'AI & SYSTEMS',
    year: '2026',
    statusLabel: 'IN DEVELOPMENT',
    isPrivateRepo: true,
    image: '/assets/projects/kairo-preview.jpg',
    imageFrameStyle: 'studio',
    description:
      'Desktop-first AI assistant currently under active engineering. Monitors real-time laptop CPU usage, RAM consumption, and system health diagnostics while managing smart reminders and quick natural-language Q&A.',
    highlights: [
      'Live hardware telemetry tracking laptop CPU load, RAM health & status',
      'Built-in task/study reminder scheduler and fast desktop Q&A queries',
      'Actively expanding toward deeper local automation & agent workflows',
    ],
    metrics: [
      { label: 'Phase', value: 'In Dev' },
      { label: 'Core Engine', value: 'Python 77.8%' },
      { label: 'UI Layer', value: 'TS 18.8%' },
    ],
    techStack: ['Python', 'TypeScript', 'Batchfile', 'Desktop Telemetry', 'System Reminders', 'AI Q&A'],
    languageBreakdown: [
      { name: 'Python', percent: 77.8, color: '#FF6B00' },
      { name: 'TypeScript', percent: 18.8, color: '#38BDF8' },
      { name: 'Batchfile', percent: 2.1, color: '#10B981' },
      { name: 'Other', percent: 1.3, color: '#A1A1AA' },
    ],
  },
  {
    id: 'stresssense',
    num: '05',
    title: 'StressSense',
    subtitle: 'Digital Well-Being Mirror • Typing & Cognitive Load Estimator',
    categoryTags: ['AI & SYSTEMS', 'FULL-STACK'],
    primaryTag: 'AI & SYSTEMS',
    year: '2026',
    statusLabel: 'LIVE PROTOTYPE',
    image: '/assets/projects/stresssense-ui-latest.png',
    imageFrameStyle: 'raw-bezel',
    description:
      'A non-intrusive mirror for digital well-being that analyzes keystroke speed, typing rhythm, error patterns, and screen-time / night-usage context to classify cognitive stress levels (Low / Moderate / High).',
    highlights: [
      'Typing rhythm & error-pattern behavioral analysis right from keystrokes',
      'Usage-context awareness factoring screen habits and late-night sessions',
      'Instant PSS-style cognitive load classification without invasive surveys',
    ],
    metrics: [
      { label: 'Signal', value: 'Typing Rhythm' },
      { label: 'Output', value: 'PSS Level' },
      { label: 'Friction', value: 'Zero Survey' },
    ],
    techStack: ['React', 'TypeScript', 'Behavioral Analytics', 'Cognitive Load UX', 'Vercel'],
    liveUrl: 'https://stress-sense-pvs.vercel.app/',
  },
  {
    id: 'quickqr',
    num: '06',
    title: 'Quick QR Generator',
    subtitle: 'Instant Vector SVG / PNG Client-Side QR Studio',
    categoryTags: ['UTILITIES', 'ON-DEVICE & WASM'],
    primaryTag: 'UTILITIES',
    year: '2025',
    statusLabel: 'OPEN SOURCE',
    image: '/assets/projects/quickqr-preview.jpg',
    imageFrameStyle: 'studio',
    description:
      'Fast client-side QR code creation tool supporting real-time URL/text encoding, customizable foreground and background color palettes, and crisp one-click SVG and PNG downloads.',
    highlights: [
      'Instant client-side QR encoding without external tracking servers',
      'Customizable HEX & contrast color swatches with live visual feedback',
      'Dual lossless SVG vector and PNG raster export buttons',
    ],
    metrics: [
      { label: 'Exports', value: 'SVG & PNG' },
      { label: 'Execution', value: '100% Client' },
      { label: 'Deploy', value: 'GH Pages' },
    ],
    techStack: ['JavaScript', 'HTML5 Canvas', 'SVG Paths', 'Tailwind CSS', 'GitHub Pages'],
    liveUrl: 'https://piyushgupta122006-design.github.io/QR-Generator/',
    githubUrl: 'https://github.com/piyushgupta122006-design/QR-Generator',
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'stage-01',
    stageNum: 'STAGE 01',
    period: '2021 – 2022',
    shortTitle: 'SSC High School Foundation',
    category: 'ACADEMIC ORIGIN',
    title: 'SSC (10th) • Seth Jugilal Poddar High School',
    institution: 'Seth Jugilal Poddar English Medium High School',
    location: 'Bhiwandi, Thane, Maharashtra',
    summary:
      'Completed secondary school education in Bhiwandi with 60.40%, sparking an early curiosity in how computers execute logic, websites render in browsers, and software automates everyday work.',
    highlights: [
      'Completed SSC board examinations (2021–2022 academic batch)',
      'Built strong discipline in analytical thinking and computer basics',
      'Started experimenting independently with HTML, CSS & web layouts',
    ],
    metrics: [
      { label: 'Qualification', value: 'SSC (10th)' },
      { label: 'Result', value: '60.40%' },
    ],
    tech: ['Foundational Logic', 'HTML5', 'CSS3', 'Problem Solving'],
  },
  {
    id: 'stage-02',
    stageNum: 'STAGE 02',
    period: '2022 – 2024',
    shortTitle: 'HSC Science Stream',
    category: 'PRE-UNIVERSITY SCIENCE',
    title: '12th (HSC Science) • BNN College Junior Wing',
    institution: 'BNN College, Bhiwandi',
    location: 'Dhamankar Naka, Bhiwandi, Thane, Maharashtra',
    summary:
      'Pursued Higher Secondary Certificate (HSC) in the Science stream at BNN College, strengthening quantitative mathematics, algorithmic reasoning, and transitioning into structured programming with C++.',
    highlights: [
      'Completed HSC Science curriculum (2022–2024)',
      'Learned procedural & OOP programming foundations alongside physics & math',
      'Prepared for full-time undergraduate Computer Science engineering',
    ],
    metrics: [
      { label: 'Stream', value: 'HSC Science' },
      { label: 'Tenure', value: '2022 – 2024' },
    ],
    tech: ['Mathematics', 'C++ Basics', 'Boolean Logic', 'Scientific Method'],
  },
  {
    id: 'stage-03',
    stageNum: 'STAGE 03',
    period: '2025 – 2026',
    shortTitle: 'B.Sc. CS Year 1 & Campus Platforms',
    category: 'UNDERGRADUATE & FIRST SHIPPED APPS',
    title: 'First Year CS (FYCS) & BNN CS Study Hub Launch',
    institution: 'BNN College, Bhiwandi',
    location: 'Dhamankar Naka, Bhiwandi, Thane, Maharashtra',
    summary:
      'Entered B.Sc. Computer Science (2025–Ongoing), delivering consistent academic growth (Sem 1: 7.09 -> Sem 2: 7.27 SGPA) while shipping real student utility tools used campus-wide.',
    highlights: [
      'Sem 1 SGPA: 7.09 -> improved to Sem 2 SGPA: 7.27 in First Year BSc CS',
      'Co-developed BNN CS Study Hub with Rishikesh Sahu, adopted by 107+ peers',
      'Built & deployed Quick QR Generator with SVG/PNG vector downloads',
    ],
    metrics: [
      { label: 'Sem 1 SGPA', value: '7.09' },
      { label: 'Sem 2 SGPA', value: '7.27' },
      { label: 'Users Served', value: '107+' },
    ],
    tech: ['React', 'Firebase Firestore', 'JavaScript', 'Tailwind CSS', 'Git/GitHub'],
  },
  {
    id: 'stage-04',
    stageNum: 'STAGE 04',
    period: 'FEB 2026',
    shortTitle: 'IBM SkillsBuild & Verified Credentials',
    category: 'CERTIFICATIONS & RECOGNITION',
    title: 'IBM SkillsBuild AI & Engineering Credentials',
    institution: 'IBM SkillsBuild & GitHub Education',
    location: 'Credly Verified Digital Badges',
    summary:
      'Earned three industry-verified IBM SkillsBuild credentials in Artificial Intelligence, communication dynamics, and structured problem solving, alongside active GitHub Student Developer Pack membership.',
    highlights: [
      'Completed Artificial Intelligence Fundamentals certification (Feb 21, 2026)',
      'Earned Problem Solving & Process Controls credential (Feb 12, 2026)',
      'Earned Communication & Personality Dynamics badge (Feb 12, 2026)',
    ],
    credentials: [
      {
        title: 'Artificial Intelligence Fundamentals',
        issuer: 'IBM SkillsBuild',
        date: 'Feb 21, 2026',
        verifyUrl: 'https://www.credly.com/badges/fab13010-9ab5-4bc5-a4b9-71d39992a685',
      },
      {
        title: 'Problem Solving and Process Controls',
        issuer: 'IBM SkillsBuild',
        date: 'Feb 12, 2026',
        verifyUrl: 'https://www.credly.com/badges/86e5d15b-309c-4982-a0ed-a9b637efcacc',
      },
      {
        title: 'Communication and Personality Dynamics',
        issuer: 'IBM SkillsBuild',
        date: 'Feb 12, 2026',
        verifyUrl: 'https://www.credly.com/badges/165e8323-f02e-425b-910f-03ac4b47a3a8',
      },
    ],
    metrics: [
      { label: 'IBM Badges', value: '3 Verified' },
      { label: 'GitHub Pack', value: 'Active' },
    ],
    tech: ['AI Fundamentals', 'Process Controls', 'Technical Communication', 'GitHub Pro'],
  },
  {
    id: 'stage-05',
    stageNum: 'STAGE 05',
    period: '2026 ONGOING',
    shortTitle: 'SYCS & Client-Side Wasm Studios',
    category: 'SYSTEMS & PRIVACY ENGINEERING',
    title: 'Second Year CS (SYCS) • FlashCrush & StressSense',
    institution: 'BNN College, Bhiwandi',
    location: 'Dhamankar Naka, Bhiwandi, Thane, Maharashtra',
    summary:
      'Advanced academic performance to Sem 3 SGPA 7.73 while pivoting toward deeper browser architecture: launched FlashCrush File Studio (29 client-side Wasm/ONNX tools + P2P Drop) and StressSense cognitive analyzer.',
    highlights: [
      'Raised SYCS Sem 3 SGPA to 7.73 (continuous semester-over-semester climb)',
      'Engineered FlashCrush with 29 privacy-first PDF, Image & AI utilities in Wasm',
      'Launched StressSense analyzing keystroke dynamics & screen context for well-being',
    ],
    metrics: [
      { label: 'Sem 3 SGPA', value: '7.73' },
      { label: 'FlashCrush Tools', value: '29 Active' },
      { label: 'Server Uploads', value: 'Zero' },
    ],
    tech: ['React 19', 'TypeScript', 'WebAssembly', 'ONNX Runtime', 'Tesseract OCR', 'PWA'],
  },
  {
    id: 'stage-06',
    stageNum: 'STAGE 06',
    period: 'CURRENT FRONTIER',
    shortTitle: 'KavachScan v1.0 & Kairo AI Desktop',
    category: 'SECURITY, R&D & PRODUCTION CAREERS',
    title: 'Shipping KavachScan v1.0.0 & Building Kairo AI',
    institution: 'Independent Engineering • BNN CS SYCS',
    location: 'Bhiwandi / Mumbai Metropolitan Region',
    summary:
      'Shipped KavachScan v1.0.0 (FastAPI, Docker, Vercel, Render — 40/40 unit tests) for pre-click Indian UPI QR, phishing URL, and APK static risk triage, while actively engineering Kairo AI Assistant (Python 77.8%, TypeScript 18.8%) and seeking SWE & AI roles.',
    highlights: [
      'Deployed KavachScan v1.0.0 with dual-mode cloud/stateless design, SSRF guard, and 40/40 unit tests',
      'Architecting Kairo AI as a private-repo desktop-first telemetry & AI assistant',
      'Open to SWE / Full-Stack / AI Systems internships and high-impact builds',
    ],
    metrics: [
      { label: 'KavachScan', value: '40/40 Tests' },
      { label: 'Kairo Core', value: 'Python 77.8%' },
      { label: 'Availability', value: 'Open Roles' },
    ],
    tech: ['FastAPI', 'Docker', 'Python', 'TypeScript', 'Three.js', 'Rapier Physics'],
  },
];

export const TECH_LAB_NODES: TechNode[] = [
  { id: 'python', name: 'Python', category: 'LANGUAGES', usage: 'Kairo AI Core (77.8%) & Scripting', accent: '#FFE052', x: 14, y: 24, delay: 0.1 },
  { id: 'ts', name: 'TypeScript', category: 'LANGUAGES', usage: 'Type-safe Full-Stack & Kairo UI (18.8%)', accent: '#3178C6', x: 32, y: 18, delay: 0.4 },
  { id: 'js', name: 'JavaScript', category: 'LANGUAGES', usage: 'Quick QR & Browser Workers', accent: '#F7DF1E', x: 52, y: 22, delay: 0.8 },
  { id: 'cpp', name: 'C++', category: 'LANGUAGES', usage: 'DSA Foundations & Systems Logic', accent: '#659AD2', x: 74, y: 20, delay: 1.1 },

  { id: 'react', name: 'React 19', category: 'FRONTEND & 3D', usage: 'FlashCrush, Study Hub & StressSense', accent: '#00D8FF', x: 20, y: 46, delay: 0.3 },
  { id: 'nextjs', name: 'Next.js', category: 'FRONTEND & 3D', usage: 'SSR Web Utilities & App Router', accent: '#F4F4F5', x: 40, y: 44, delay: 0.7 },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'FRONTEND & 3D', usage: 'Carbon & Solar Amber Design Systems', accent: '#38BDF8', x: 60, y: 48, delay: 0.2 },
  { id: 'threejs', name: 'Three.js / R3F', category: 'FRONTEND & 3D', usage: 'Interactive 3D Physics Lanyard Badge', accent: '#FF6B00', x: 82, y: 42, delay: 0.9 },

  { id: 'wasm', name: 'WebAssembly', category: 'SYSTEMS & AI', usage: 'FlashCrush Zero-Upload Engine', accent: '#A855F7', x: 12, y: 70, delay: 0.5 },
  { id: 'onnx', name: 'ONNX Runtime', category: 'SYSTEMS & AI', usage: 'On-Device Vision & BG Removal', accent: '#10B981', x: 34, y: 72, delay: 1.0 },
  { id: 'gemini', name: 'Gemini / Claude', category: 'SYSTEMS & AI', usage: 'AI Engineering & Agent Workflows', accent: '#FFA043', x: 55, y: 74, delay: 0.6 },
  { id: 'rapier', name: 'Rapier 3D Physics', category: 'SYSTEMS & AI', usage: 'Rigid-Body Joints & Collision', accent: '#F59E0B', x: 76, y: 68, delay: 1.2 },

  { id: 'firebase', name: 'Firebase', category: 'CLOUD & TOOLS', usage: 'Study Hub Auth & Firestore (107+)', accent: '#FFA000', x: 25, y: 82, delay: 0.2 },
  { id: 'vite', name: 'Vite 6', category: 'CLOUD & TOOLS', usage: 'Fast HMR & Production Bundling', accent: '#BD34FE', x: 46, y: 83, delay: 0.8 },
  { id: 'github', name: 'Git & GitHub', category: 'CLOUD & TOOLS', usage: 'Source Control & Student Pack', accent: '#F4F4F5', x: 66, y: 82, delay: 0.4 },
  { id: 'aiides', name: 'Windsurf & Qoder', category: 'CLOUD & TOOLS', usage: 'AI-Native Engineering Environments', accent: '#FF6B00', x: 86, y: 80, delay: 1.3 },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ibm-ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
    issuedOn: 'Feb 21, 2026',
    category: 'AI & ML Credential',
    previewImage: '/assets/certificates/ibm-ai-fundamentals-preview.png',
    pdfUrl: '/assets/certificates/ibm-ai-fundamentals.pdf',
    downloadName: 'Piyush_Gupta_IBM_AI_Fundamentals.pdf',
    verifyUrl: 'https://www.credly.com/badges/fab13010-9ab5-4bc5-a4b9-71d39992a685',
  },
  {
    id: 'ibm-problem-solving',
    title: 'Customer Engagement: Problem Solving & Process Controls',
    issuer: 'IBM SkillsBuild',
    issuedOn: 'Feb 12, 2026',
    category: 'Systems & Process',
    previewImage: '/assets/certificates/ibm-problem-solving-preview.png',
    pdfUrl: '/assets/certificates/ibm-problem-solving.pdf',
    downloadName: 'Piyush_Gupta_IBM_Problem_Solving.pdf',
    verifyUrl: 'https://www.credly.com/badges/86e5d15b-309c-4982-a0ed-a9b637efcacc',
  },
  {
    id: 'ibm-communication-dynamics',
    title: 'Customer Engagement: Communication & Personality Dynamics',
    issuer: 'IBM SkillsBuild',
    issuedOn: 'Feb 12, 2026',
    category: 'Communication',
    previewImage: '/assets/certificates/ibm-communication-dynamics-preview.png',
    pdfUrl: '/assets/certificates/ibm-communication-dynamics.pdf',
    downloadName: 'Piyush_Gupta_IBM_Communication_Dynamics.pdf',
    verifyUrl: 'https://www.credly.com/badges/165e8323-f02e-425b-910f-03ac4b47a3a8',
  },
];
