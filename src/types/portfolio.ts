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

export interface FeaturedProject {
  id: string;
  name: string;
  category: string;
  status: string;
  description: string;
  technologies: string[];
  features: string[];
  featuresHeading?: string;
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  isPlaceholder?: boolean;
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  organization?: string;
  description: string;
}

export interface TechCategory {
  id: string;
  title: string;
  items: string[];
}
