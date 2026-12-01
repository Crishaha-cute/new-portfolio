import type { JourneyMilestone } from '@/src/types/portfolio';

/**
 * Centralized Academic & Development Journey milestones.
 *
 * NOTE: Dates are intentionally left as clean editable labels rather than
 * invented years. Replace any `period` value (e.g. "2023 — Present")
 * whenever you want to display specific dates.
 */
export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'nemsu-cs',
    index: '01',
    period: 'Academic Foundation · Ongoing',
    title: 'Computer Science Education',
    organization: 'North Eastern Mindanao State University (NEMSU)',
    description:
      'Studying Computer Science at NEMSU in the Philippines, building core foundations in programming logic, algorithms, database concepts, and software engineering principles.',
    focusPoints: ['Computer Science', 'Programming Fundamentals', 'Problem Solving'],
    isDatePlaceholder: true,
  },
  {
    id: 'web-development',
    index: '02',
    period: 'Learning Track · Ongoing',
    title: 'Learning Modern Web Development',
    description:
      'Progressing from core HTML, CSS, and JavaScript fundamentals into structured frontend and backend development with React, TypeScript, Tailwind CSS, PHP, and Laravel.',
    focusPoints: ['Frontend Interfaces', 'Backend Architecture', 'Relational Databases'],
    isDatePlaceholder: true,
  },
  {
    id: 'personal-projects',
    index: '03',
    period: 'Practical Experience · Ongoing',
    title: 'Building Personal Projects',
    description:
      'Applying classroom knowledge and self-study to end-to-end personal builds—turning ideas into working applications like LearnMate AI while designing upcoming interactive concepts such as Dungeon Zero.',
    focusPoints: ['Full-Stack Practice', 'UI/UX Iteration', 'Version Control'],
    isDatePlaceholder: true,
  },
  {
    id: 'ai-and-software',
    index: '04',
    period: 'Current Exploration · Ongoing',
    title: 'Exploring Artificial Intelligence & Software Development',
    description:
      'Investigating how generative AI and AI API integrations can enhance everyday software and learning tools, while continuously sharpening code quality and engineering habits.',
    focusPoints: ['Generative AI', 'AI API Integration', 'Continuous Learning'],
    isDatePlaceholder: true,
  },
];

export const aboutSecondaryNote =
  'Outside of coursework at North Eastern Mindanao State University (NEMSU), I spend time experimenting with modern web stacks, learning how AI tools can solve practical problems, and refining my workflow through personal projects.';

export const aboutHighlights = [
  {
    label: 'Name',
    value: 'Cris E. Manzano',
  },
  {
    label: 'Status',
    value: 'Computer Science Student',
  },
  {
    label: 'University',
    value: 'North Eastern Mindanao State University (NEMSU)',
  },
  {
    label: 'Location',
    value: 'Philippines',
  },
  {
    label: 'Website',
    value: 'crismanzano.dev',
  },
] as const;
