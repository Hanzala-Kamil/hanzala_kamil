import {
  CodeXml,
  Database,
  Layers,
  Radio,
  Server,
  Smartphone,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

export type Tone = 'primary' | 'secondary'

export type ProjectVariant =
  | 'mindlogs'
  | 'alpha-access'
  | 'pikit'
  | 'illumidel'
  | 'simi-connect'
  | 'sustainx'
  | 'ikaro'
  | 'expiryalert'

export type Project = {
  slug: string
  name: string
  category: string
  badge: string
  description: string
  highlights?: string[]
  contributionSummary?: string
  contributions: string[]
  stack: string[]
  scope: string
  url?: string
  mockup: ProjectVariant
}

export type Capability = {
  title: string
  description: string
  icon: LucideIcon
  tone: Tone
}

export type SkillGroup = {
  title: string
  icon: LucideIcon
  tone: Tone
  items: string[]
}

export type ExperienceEntry = {
  company: string
  period: string
  role: string
  description: string
  dotClass: string
  roleClass: string
}

export type Certification = {
  title: string
  issued: string
}

export const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
] as const

export const profile = {
  name: 'Hanzala Kamil',
  location: 'Lahore, Pakistan',
  github: 'https://github.com/Hanzala-Kamil',
  linkedin: 'https://www.linkedin.com/in/hanzalakamil/',
  credly: 'https://www.credly.com/users/hanzala-kamil',
  portraitUrl:
    'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mayri%20image-bhoUAU7IPhFZO9YkCtRfCbebZx0P2C.png',
} as const

export const capabilities: Capability[] = [
  {
    title: 'Full-Stack Development',
    description: 'Building end-to-end web applications.',
    icon: Layers,
    tone: 'primary',
  },
  {
    title: 'Backend Engineering',
    description: 'APIs, databases, authentication, and scalable architecture.',
    icon: Server,
    tone: 'secondary',
  },
  {
    title: 'AI Integration',
    description: 'Integrating AI capabilities into real-world applications.',
    icon: Sparkles,
    tone: 'primary',
  },
  {
    title: 'IoT & Device Integration',
    description: 'Connecting software platforms with smart devices and real-time systems.',
    icon: Radio,
    tone: 'secondary',
  },
]

export const projects: Project[] = [
  {
    slug: 'mindlogs',
    name: 'MindLogs',
    category: 'AI-Powered Emotional Wellness Application',
    badge: 'Professional · Backend & AI',
    description:
      'An emotional diary application that provides users with personalized AI-powered feedback, mood tracking, and scheduled insights.',
    highlights: [
      'Backend API & business logic',
      'OpenAI feedback workflows',
      'RevenueCat subscriptions',
      'FCM push notifications',
    ],
    contributions: [
      'Backend API development and core business logic implementation',
      'AI-powered feedback workflows with OpenAI integration',
      'Premium subscription management and RevenueCat integration',
      'Push notification workflows via Firebase Cloud Messaging',
      'Database schema and queries using Prisma and Supabase',
    ],
    stack: ['Flutter', 'Express.js', 'TypeScript', 'Prisma', 'Supabase', 'OpenAI', 'RevenueCat'],
    scope: 'Professional Project (Satus Systems)',
    mockup: 'mindlogs',
  },
  {
    slug: 'alpha-access',
    name: 'Alpha Access',
    category: 'Smart Access Control & IoT',
    badge: 'Professional · Backend & IoT',
    description:
      'A smart lock management platform that allows users to manage compatible smart locks and control access remotely.',
    highlights: [
      'NestJS backend & RN integration',
      'TTLock SDK & cloud API',
      'BLE & gateway remote unlock',
      'eKeys, passcodes & fingerprints',
    ],
    contributions: [
      'NestJS backend development and React Native integration',
      'TTLock SDK and cloud API integration',
      'BLE and gateway-based operations for remote unlocking',
      'eKeys, passcodes, fingerprint, and access record workflows',
      'Device management and PostgreSQL persistence',
    ],
    stack: ['React Native', 'NestJS', 'TypeScript', 'PostgreSQL', 'Firebase', 'TTLock'],
    scope: 'Professional Project (Satus Systems)',
    mockup: 'alpha-access',
  },
  {
    slug: 'pikit',
    name: 'Pikit',
    category: 'Sports Booking & Lesson Management',
    badge: 'Professional · Backend',
    description:
      'A platform connecting athletes and coaches through sports booking and lesson management workflows.',
    highlights: [
      'NestJS backend development',
      'Booking business logic',
      'Athlete & coach workflows',
      'REST API & Firebase integration',
    ],
    contributions: [
      'Backend development in NestJS and TypeScript',
      'Booking-related business logic and scheduling validation',
      'Athlete and coach workflow orchestration',
      'REST API development and Firebase integration',
    ],
    stack: ['NestJS', 'TypeScript', 'Firebase', 'REST APIs'],
    scope: 'Professional Project (Satus Systems)',
    mockup: 'pikit',
  },
  {
    slug: 'illumidel',
    name: 'Illumidel',
    category: 'IoT & Smart Lighting Management',
    badge: 'Professional · Backend & IoT',
    description:
      'A multi-tenant smart lighting management platform that connects LED controllers through secure real-time communication.',
    highlights: [
      'NestJS backend architecture',
      'WebSocket real-time comms',
      'WLED device integration',
      'Admin, Dealer & Client RBAC',
    ],
    contributions: [
      'NestJS backend architecture and MySQL / TypeORM data layer',
      'WebSocket real-time communication with LED controllers',
      'WLED device integration',
      'Role-based architecture for Admin, Dealer, and Client',
    ],
    stack: ['NestJS', 'TypeScript', 'MySQL', 'TypeORM', 'WebSockets', 'WLED'],
    scope: 'Professional Project (Satus Systems)',
    mockup: 'illumidel',
  },
  {
    slug: 'simi-connect',
    name: 'Simi Connect',
    category: 'Digital Signage & DOOH',
    badge: 'Team Product',
    description:
      'A digital signage platform allowing users to upload, schedule, and distribute advertisements across multiple screens.',
    contributionSummary:
      'Worked with a team on platform development, user experience, real-time updates, content delivery, and backend architecture.',
    contributions: [
      'Collaborated with the engineering team on platform development',
      'Contributed to user experience and real-time updates',
      'Supported content delivery and backend architecture workflows',
    ],
    stack: ['Web Development', 'API Integration', 'Real-time Systems'],
    scope: 'Team-Based Product',
    url: 'https://simiconnect.com/',
    mockup: 'simi-connect',
  },
  {
    slug: 'sustainx',
    name: 'SustainX',
    category: 'Enterprise ESG Management Platform',
    badge: 'Team Product',
    description:
      'An ESG platform built for Saudi Arabia, helping organizations track, manage, and report environmental, social, and governance data.',
    contributionSummary:
      'Team-based development, interface improvements, data management, and platform workflows.',
    contributions: [
      'Team-based full-stack development',
      'Interface improvements for enterprise data workflows',
      'Data management and reporting workflow support',
    ],
    stack: ['Enterprise Web', 'Data Workflows', 'ESG Reporting'],
    scope: 'Team-Based Product',
    url: 'https://sustainx.sa/en/home',
    mockup: 'sustainx',
  },
  {
    slug: 'ikaro',
    name: 'Ikaro',
    category: 'Smart Device Control / IoT',
    badge: 'IoT Panel',
    description:
      'A Tuya Mini IDE-based smart device control panel featuring interactive device management, real-time status updates, timers, and custom controls.',
    contributions: [
      'Interactive smart device control panel UI in React and TypeScript',
      'Real-time device status synchronization and timer controls',
      'Tuya Mini IDE device integration',
    ],
    stack: ['React', 'TypeScript', 'Tuya Mini IDE', 'IoT'],
    scope: 'IoT Control Panel',
    mockup: 'ikaro',
  },
  {
    slug: 'expiryalert',
    name: 'ExpiryAlert',
    category: 'Personal Product Tracking Application',
    badge: 'Personal Project',
    description:
      'A personal application concept for tracking product expiry dates through barcode scanning, OCR, and notifications.',
    contributions: [
      'Designed and prototyped Flutter mobile workflow',
      'Barcode scanning and OCR-based expiry date capture',
      'Supabase storage and scheduled push notifications',
    ],
    stack: ['Flutter', 'Supabase', 'Barcode Scanning', 'OCR', 'Push Notifications'],
    scope: 'Personal Project Concept',
    mockup: 'expiryalert',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: CodeXml,
    tone: 'primary',
    items: ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Vue.js', 'HTML5', 'CSS3'],
  },
  {
    title: 'Backend',
    icon: Server,
    tone: 'secondary',
    items: [
      'Node.js',
      'Express.js',
      'NestJS',
      'REST APIs',
      'WebSockets',
      'Authentication & Authorization',
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    tone: 'primary',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Prisma', 'TypeORM'],
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    tone: 'secondary',
    items: ['Flutter', 'React Native', 'Firebase'],
  },
  {
    title: 'AI & Integrations',
    icon: Sparkles,
    tone: 'primary',
    items: [
      'OpenAI API',
      'Google AI Studio',
      'RevenueCat',
      'Firebase Cloud Messaging',
      'TTLock',
      'Tuya IoT',
      'WLED',
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    tone: 'secondary',
    items: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code', 'Cursor', 'Google Cloud'],
  },
]

export const experience: ExperienceEntry[] = [
  {
    company: 'Satus Systems',
    period: '2 years – Present',
    role: 'Full-Stack Engineer',
    description:
      'Working on modern software applications, backend services, responsive interfaces, API integrations, and IoT-related solutions. Selected work includes MindLogs, Alpha Access, Pikit, and Illumidel.',
    dotClass: 'bg-electric-violet',
    roleClass: 'text-electric-violet-light',
  },
  {
    company: 'The Global IT Solutions',
    period: '9 months',
    role: 'Software Development Experience',
    description:
      'Worked on professional web development, responsive interfaces, and MERN stack-based company website development.',
    dotClass: 'bg-subtle-blue',
    roleClass: 'text-subtle-blue-light',
  },
  {
    company: 'See Biz',
    period: '13 months',
    role: 'Trainee Software Engineer',
    description:
      'Earlier professional experience building foundational software engineering practices, frontend implementation, and web development workflows.',
    dotClass: 'bg-outline',
    roleClass: 'text-on-surface-variant',
  },
]

export const education = {
  institution: 'Riphah International University',
  program: 'IT Management Program',
  status: 'Currently pursuing a two-year program.',
  badge: 'In Progress',
} as const

export const certifications: Certification[] = [
  { title: 'Develop AI-Powered Prototypes in Google AI Studio', issued: 'July 27, 2026' },
  { title: 'Build a Website on Google Cloud Skill Badge', issued: 'June 9, 2026' },
  { title: 'Manage Data Models in Looker Skill Badge', issued: 'December 9, 2025' },
  { title: 'Analyze Sentiment with Natural Language API Skill Badge', issued: 'December 3, 2025' },
  {
    title: 'Protect Sensitive Data with Data Loss Prevention Skill Badge',
    issued: 'November 28, 2025',
  },
  {
    title: 'Prepare Data for ML APIs on Google Cloud Skill Badge',
    issued: 'November 27, 2025',
  },
  { title: 'Automate Data Capture at Scale with Document AI Skill Badge', issued: 'November 26, 2025' },
  {
    title: 'Monitor and Manage Google Cloud Resources Skill Badge',
    issued: 'November 26, 2025',
  },
]

export const processSteps = [
  'Understand',
  'Plan',
  'Design',
  'Develop',
  'Integrate',
  'Test & Deploy',
] as const
