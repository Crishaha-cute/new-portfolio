import type { NavItem, PersonalInfo, SocialLink } from '@/src/types/portfolio';

export const personalInfo: PersonalInfo = {
  name: 'Cris E. Manzano',
  shortName: 'Cris Manzano',
  title: 'Aspiring Web Developer',
  subtitle: 'Computer Science Student',
  university: 'North Eastern Mindanao State University (NEMSU)',
  universityShort: 'NEMSU',
  location: 'Philippines',
  website: 'crismanzano.dev',
  websiteUrl: 'https://crismanzano.dev',
  heroIntro:
    'I am a Computer Science student interested in technology, programming, and software development. I enjoy building web applications, exploring artificial intelligence, and steadily sharpening my craft through hands-on personal projects.',
  aboutIntro:
    "I'm Cris E. Manzano, a Computer Science student who enjoys exploring technology and building software solutions. I am interested in web development, programming, and artificial intelligence. I enjoy learning new tools and turning ideas into functional projects while continuously improving my skills.",
  focusAreas: [
    'Web Applications',
    'Artificial Intelligence',
    'Software Development',
  ],
  profileFacts: [
    {
      label: 'Education',
      value: 'B.S. in Computer Science',
      secondary: 'North Eastern Mindanao State University (NEMSU)',
    },
    {
      label: 'Focus',
      value: 'Web Development & AI Exploration',
      secondary: 'Frontend, backend fundamentals, and practical personal builds',
    },
    {
      label: 'Based in',
      value: 'Philippines',
      secondary: 'crismanzano.dev',
    },
  ],
};

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

/**
 * Editable social profile links.
 * Replace placeholder URLs with your exact profile handles when ready.
 */
export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com',
    href: 'https://github.com',
    external: true,
    isPlaceholder: true,
  },
  {
    id: 'website',
    label: 'Website',
    handle: 'crismanzano.dev',
    href: 'https://crismanzano.dev',
    external: true,
  },
];

export const upcomingSectionScaffolds = [
  {
    id: 'projects' as const,
    index: '01',
    title: 'Featured Projects',
    summary:
      'Selected builds including LearnMate AI, SuroyBrew, and Dungeon Zero — scheduled for Phase 2.',
  },
  {
    id: 'journey' as const,
    index: '02',
    title: 'Journey',
    summary:
      'Academic background at NEMSU and personal software development milestones — scheduled for Phase 3.',
  },
  {
    id: 'stack' as const,
    index: '03',
    title: 'Technology Stack',
    summary:
      'Frontend, backend, database, tooling, and AI technologies — scheduled for Phase 4.',
  },
  {
    id: 'about' as const,
    index: '04',
    title: 'About',
    summary:
      'Personal background, interests, and approach to learning software development — scheduled for Phase 3.',
  },
  {
    id: 'contact' as const,
    index: '05',
    title: 'Contact',
    summary:
      'Direct contact form interface and profile links — scheduled for Phase 5.',
  },
] as const;
