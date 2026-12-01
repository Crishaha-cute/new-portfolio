import type { FeaturedProject } from '@/src/types/portfolio';

/**
 * Centralized Featured Projects configuration.
 * Contains exactly the three featured projects:
 * 1. LearnMate AI
 * 2. SuroyBrew
 * 3. Dungeon Zero
 *
 * To attach actual project screenshots, place image files in `public/projects/`
 * (e.g. `/projects/learnmate-ai.png`) and set `imageUrl` and `imageAlt`.
 * To attach repository or live demo links, set `githubUrl` and/or `liveUrl`.
 */
export const featuredProjects: FeaturedProject[] = [
  {
    id: 'learnmate-ai',
    index: '01',
    name: 'LearnMate AI',
    category: 'Educational Platform',
    status: 'Featured Project',
    description:
      'An AI-powered learning platform designed to make studying more interactive and accessible for students and educators.',
    extendedDescription:
      'LearnMate AI brings together dedicated workflows for both students and educators inside a structured classroom environment—combining AI-assisted study generation, learning material organization, engagement through a virtual learning pet, and performance visibility.',
    technologiesHeading: 'Technologies',
    technologies: ['React', 'TypeScript', 'Laravel', 'MySQL', 'Gemini AI'],
    featuresHeading: 'Platform Capabilities',
    features: [
      'Separate student and teacher portals',
      'AI-generated quizzes and flashcards',
      'Learning materials management',
      'Virtual learning pet',
      'Classroom management',
      'Student performance analytics',
      'Classroom leaderboards',
    ],
    previewVariant: 'learnmate',
    previewCaption: 'Platform architecture overview · Add actual screenshot in src/data/projects.ts',
    // imageUrl: '/projects/learnmate-ai.png',
    // imageAlt: 'LearnMate AI student and teacher dashboard preview',
    // liveUrl: 'https://...',
    // githubUrl: 'https://github.com/...',
  },
  {
    id: 'suroybrew',
    index: '02',
    name: 'SuroyBrew',
    category: 'Project Details Pending',
    status: 'Editable Placeholder',
    description:
      'Editable project placeholder. SuroyBrew source files and documentation were not found in this workspace—update src/data/projects.ts with verified project details once available.',
    extendedDescription:
      'No assumptions or invented details have been added for SuroyBrew. Replace the placeholder description, verified technology stack, features, screenshot, and repository links directly inside src/data/projects.ts.',
    technologiesHeading: 'Technologies (Editable Placeholder)',
    technologies: [],
    featuresHeading: 'Verified Features (Pending Source Documentation)',
    features: [],
    previewVariant: 'suroybrew',
    previewCaption: 'Preview placeholder · Add verified screenshot and details in src/data/projects.ts',
    isPlaceholder: true,
    placeholderNote:
      'Awaiting verified details from the SuroyBrew repository (README, source code, stack, and screenshots).',
    // imageUrl: '/projects/suroybrew.png',
    // imageAlt: 'SuroyBrew application screenshot',
    // liveUrl: 'https://...',
    // githubUrl: 'https://github.com/...',
  },
  {
    id: 'dungeon-zero',
    index: '03',
    name: 'Dungeon Zero',
    category: '3D Roguelike Dungeon Crawler',
    status: 'In Development',
    description:
      'A 3D roguelike dungeon crawler focused on dungeon exploration, combat, enemies, and progression.',
    extendedDescription:
      'Dungeon Zero is currently in active development. The architecture and gameplay systems listed below outline the planned concept and target technology stack rather than completed features.',
    technologiesHeading: 'Planned Technologies',
    technologies: [
      'React',
      'TypeScript',
      'Three.js',
      'React Three Fiber',
      'Tailwind CSS',
      'Zustand',
    ],
    featuresHeading: 'Concept & Planned Features',
    features: [
      'First-person dungeon exploration',
      'Procedurally generated rooms and corridors',
      'Real-time combat',
      'Different enemy types',
      'Weapons and loot',
      'Character progression',
      'Boss encounters',
    ],
    previewVariant: 'dungeon-zero',
    previewCaption: 'Concept schematic · In Development',
    // imageUrl: '/projects/dungeon-zero.png',
    // imageAlt: 'Dungeon Zero 3D dungeon preview',
    // liveUrl: 'https://...',
    // githubUrl: 'https://github.com/...',
  },
];
