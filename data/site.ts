export const siteConfig = {
  name: 'Samir Meshram',
  shortName: 'Samir M',
  title: 'Full Stack Developer',
  subtitle: 'Full Stack Developer • Python & Java • Data Scientist',
  description:
    'Samir Meshram is a full stack developer specializing in frontend, backend, Python, Java, data science, APIs, and practical digital products.',
  url: 'https://samirmeshram.in',
  location: 'Nagpur, Maharashtra, India',
  email: 'samm9421@gmail.com',
  phonePrimary: '8275907638',
  phoneSecondary: '7588175243',
  availability: 'Open to full-time, internships, part-time, freelance, and project collaboration.',
  social: {
    github: 'https://github.com/SamirYMeshram',
    linkedin: 'https://www.linkedin.com/in/samir-meshram/',
    x: 'https://x.com/SameerMesh91741',
    devto: 'https://dev.to/samirymeshram'
  }
};

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/services', label: 'Services' },
  { href: '/journey', label: 'Journey' },
  { href: '/contact', label: 'Contact' },
  { href: '/glass-lab', label: 'Lab' }
];

export const roleChips = ['Full Stack Engineer', 'Backend Builder', 'React / Next.js', 'Python Developer', 'Java Developer', 'Data-Oriented Problem Solver'];

export const metrics = [
  { value: '95%', label: 'Full Stack Development', note: 'Frontend + backend delivery' },
  { value: '92%', label: 'Backend Development', note: 'APIs, auth, protected routes' },
  { value: '91%', label: 'Python Development', note: 'Automation, data, PDF tools' },
  { value: '89%', label: 'Java Development', note: 'Logic and application building' }
];

export const principles = [
  'Build practical products, not only concepts.',
  'Balance frontend clarity with backend reliability.',
  'Keep architecture understandable and maintainable.',
  'Learn continuously through real projects and iteration.',
  'Prefer responsible execution over noisy complexity.'
];

export const services = [
  {
    title: 'Full Stack Product Development',
    summary: 'End-to-end product delivery with modern frontend, backend logic, APIs, and database integration.',
    bullets: ['Next.js / React interfaces', 'Node.js API architecture', 'Authentication and protected routes', 'Database schema and real workflows']
  },
  {
    title: 'Frontend Interfaces',
    summary: 'Responsive, polished, and modern interfaces focused on readability, motion, and clarity.',
    bullets: ['Landing pages and portfolio websites', 'Component systems', 'Responsive UI implementation', 'Accessible interaction patterns']
  },
  {
    title: 'Backend Systems & APIs',
    summary: 'Organized backend services for business logic, data flow, and secure application behavior.',
    bullets: ['REST API development', 'Validation and route protection', 'Database integration', 'Admin and reporting flows']
  },
  {
    title: 'Python & Java Projects',
    summary: 'Utility apps, academic builds, and practical software using Python, Java, and automation-oriented workflows.',
    bullets: ['Document processing', 'Automation and tooling', 'Algorithmic problem solving', 'Academic and practical project support']
  }
];

export const skillGroups = [
  {
    group: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Responsive layouts', 'UI architecture']
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'Authentication', 'Protected routes', 'Validation', 'Server-side logic']
  },
  {
    group: 'Databases',
    items: ['Supabase', 'PostgreSQL', 'MongoDB', 'MySQL', 'Schema design', 'Data flow', 'Query thinking']
  },
  {
    group: 'Programming',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Problem solving', 'Data-oriented thinking']
  },
  {
    group: 'Tools & Platforms',
    items: ['GitHub', 'Docker', 'AWS', 'Figma', 'GraphQL', 'APIs', 'Deployment workflows']
  }
];

export const skillLevels = [
  ['Full Stack Development', 95],
  ['Backend Development', 92],
  ['Java Development', 89],
  ['Python Development', 91],
  ['Data Science', 82],
  ['Frontend Development', 90],
  ['API Design', 87],
  ['Database Handling', 85]
] as const;

export const journey = [
  {
    year: '2021',
    title: 'Foundation chapter',
    body: 'Studied 11th standard at Mount Jr. College of Science, Saoli. Strengthened logic, mathematics, and science-oriented thinking while building curiosity for computers.'
  },
  {
    year: '2022',
    title: 'Education chapter',
    body: 'Completed 12th standard and prepared for engineering education with a computer-focused direction and stronger study discipline.'
  },
  {
    year: '2023',
    title: 'Academic chapter',
    body: 'Started B.Tech / B.E. in Computer Science and Engineering (Data Science) under RTMNU, Nagpur University. Improved programming fundamentals and explored frontend, backend, Java, Python, and data science.'
  },
  {
    year: '2024',
    title: 'Project chapter',
    body: 'Built practical Python-based projects such as PDF to Audiobook V2 and Video to SRT, gaining confidence through debugging, implementation, and experimentation.'
  },
  {
    year: '2025',
    title: 'Expansion chapter',
    body: 'Moved deeper into full stack and document-processing projects, including QuickBite Delivery and PDF Translation Tool, with stronger confidence in frontend/backend coordination.'
  },
  {
    year: '2026',
    title: 'Current chapter',
    body: 'Focused on opportunities, growth, and practical contribution—open to full-time roles, internships, and project-based collaboration from Nagpur, Maharashtra.'
  }
];

export const projects = [
  {
    title: 'Sam Study Tracker',
    category: 'Supabase Productivity App',
    stack: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    summary:
      'A Supabase-connected study tracking system for revision, quiz practice, mock performance, newspaper reading, and long-term progress visibility.',
    link: 'https://samirmeshram.in/projects/Mock-Performance-Tracker/index.html',
    accent: 'teal',
    features: ['Supabase Auth', 'Real database records', 'Progress analytics', 'Schema-driven input flows']
  },
  {
    title: 'Daily Goal Tracker',
    category: 'Full Stack • Supabase',
    stack: ['JavaScript', 'Supabase', 'Dashboard UI'],
    summary:
      'A daily goal tracker with secure login, task management, checklist workflows, reports, history, and admin-controlled structure.',
    link: 'https://samirmeshram.in/projects/daily-goal-tracker/index.html',
    accent: 'violet',
    features: ['Secure login', 'Task manager', 'Reports and history', 'Activity logs']
  },
  {
    title: 'QuickBite Delivery',
    category: 'Full Stack Web App',
    stack: ['Frontend', 'Backend', 'Admin Panel'],
    summary:
      'A food delivery web app with customer ordering flows and a working admin panel for products, users, and order management.',
    link: 'https://github.com/SamirYMeshram/mywebsite',
    accent: 'amber',
    features: ['Customer ordering', 'Admin panel', 'Order management', 'Responsive frontend']
  },
  {
    title: 'PDF to Audiobook V2',
    category: 'Python AI Project',
    stack: ['Python', 'OCR', 'Audio'],
    summary:
      'A document-to-audio system that extracts PDF content, analyzes tone, and produces a more natural audiobook-style MP3 output.',
    link: 'https://github.com/SamirYMeshram/pdf-to-audiobook-V2',
    accent: 'pink',
    features: ['PDF extraction', 'Tone-aware narration', 'OCR support', 'MP3 generation']
  },
  {
    title: 'PDF Translation Tool',
    category: 'Python • Translation Tool',
    stack: ['Python', 'OCR', 'Layout Preservation'],
    summary:
      'A smart PDF-to-PDF translation system that preserves layout, colors, and visual structure while translating content.',
    link: 'https://github.com/SamirYMeshram/PDF-Translation-Tool',
    accent: 'cyan',
    features: ['Layout preservation', 'Font preservation', 'Scanned PDF support', 'Large-document friendly']
  },
  {
    title: 'Video to SRT',
    category: 'Python • Subtitle Tool',
    stack: ['Python', 'Speech Recognition', 'Subtitle Processing'],
    summary:
      'An automatic subtitle generator that converts video speech into timestamped SRT captions with audio cleanup and punctuation restoration.',
    link: 'https://github.com/SamirYMeshram/Video-to-srt',
    accent: 'lime',
    features: ['Speech-to-text', 'Timestamp generation', 'Subtitle segmentation', 'SRT output']
  }
];

export const contactOptions = [
  'Full-time role',
  'Internship',
  'Part-time role',
  'Freelance / Project',
  'Academic collaboration',
  'Open to discussion'
];
