export type SectionId =
  | 'home'
  | 'projects'
  | 'journey'
  | 'stack'
  | 'about'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface SocialLink {
  id: 'github' | 'website' | 'linkedin' | 'email';
  label: string;
  handle: string;
  href: string;
  external: boolean;
  isPlaceholder?: boolean;
}

export interface ProfileFact {
  label: string;
  value: string;
  secondary?: string;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  title: string;
  subtitle: string;
  university: string;
  universityShort: string;
  location: string;
  website: string;
  websiteUrl: string;
  heroIntro: string;
  aboutIntro: string;
  focusAreas: string[];
  profileFacts: ProfileFact[];
}

export type ProjectPreviewVariant = 'learnmate' | 'suroybrew' | 'dungeon-zero';

export interface FeaturedProject {
  id: string;
  index: string;
  name: string;
  category: string;
  status: string;
  description: string;
  extendedDescription?: string;
  technologies: string[];
  technologiesHeading: string;
  features: string[];
  featuresHeading: string;
  previewVariant: ProjectPreviewVariant;
  previewCaption: string;
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
  isPlaceholder?: boolean;
  placeholderNote?: string;
}

export interface JourneyMilestone {
  id: string;
  index: string;
  period: string;
  title: string;
  organization?: string;
  description: string;
  focusPoints?: string[];
  isDatePlaceholder?: boolean;
}

export type TechCategoryIcon = 'frontend' | 'backend' | 'database' | 'ai';

export interface TechCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: TechCategoryIcon;
  items: string[];
}
