import type { TechCategory } from '@/src/types/portfolio';

/**
 * Centralized Technology Stack configuration.
 * Organized by category without arbitrary proficiency ratings or percentages.
 */
export const techCategories: TechCategory[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Development',
    description:
      'Markup, responsive styling, component architecture, and interactive interfaces.',
    icon: 'frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend Development',
    description:
      'Server-side application logic, web frameworks, and general-purpose scripting.',
    icon: 'backend',
    items: ['PHP', 'Laravel', 'Python'],
  },
  {
    id: 'database-tools',
    index: '03',
    title: 'Database and Tools',
    description:
      'Relational data storage, hosted backend tooling, and source version control.',
    icon: 'database',
    items: ['MySQL', 'Supabase', 'Git', 'GitHub'],
  },
  {
    id: 'ai-other',
    index: '04',
    title: 'AI and Other Skills',
    description:
      'Applied generative AI workflows, API integration, visual design, and media editing.',
    icon: 'ai',
    items: [
      'Generative AI',
      'AI API Integration',
      'Canva',
      'UI/UX Design',
      'Video Editing',
    ],
  },
];
