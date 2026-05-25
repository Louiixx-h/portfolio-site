export interface SiteConfig {
  siteTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPhrase: string;
  enableSound: boolean;
  enableCustomCursor: boolean;
  enableParticles: boolean;
  playButtonText: string;
  aboutButtonText: string;
  projectsButtonText: string;
  linksButtonText: string;
}

export interface Stat {
  name: string;
  level: number;
  class: string;
}

export interface Highlight {
  title: string;
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Profile {
  name: string;
  title: string;
  shortBio: string;
  aboutText: string;
  avatar: string;
  email: string;
  location: string;
  stats: Stat[];
  highlights: Highlight[];
  achievements: Achievement[];
}

export interface GameplayInfo {
  controls: { action: string; key: string }[];
  mechanics: string[];
}

export interface Project {
  id: string;
  title: string;
  type: "android" | "game" | "backend" | "web";
  categoryLabel: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image: string;
  githubUrl?: string;
  demoUrl?: string;
  playUrl?: string;
  featured: boolean;
  problemSolved?: string;
  keyFeatures?: string[];
  technicalChallenges?: string[];
  learnings?: string[];
  gameplay?: GameplayInfo;
}

export interface SkillItem {
  name: string;
  level: number;
  icon: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  skills: SkillItem[];
}

export interface SkillsData {
  categories: SkillCategory[];
}

export interface LinkItem {
  id: string;
  title: string;
  icon: string;
  url: string;
  description: string;
}
