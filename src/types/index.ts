// src/types/index.ts
// Lahat ng TypeScript types at interfaces

export interface Experience {
  title: string;
  company: string;
  period: string;
  location: string;
  responsibilities: string[];
}

export interface Project {
  title: string;
  subtitle: string;
  role: string;
  tech: string[];
  features: string[];
  icon: string;
  highlight?: boolean;
  image?: string;
  images?: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Reference {
  name: string;
  title: string;
  company: string;
  phone: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  summary: string;
  contact: {
    phone: string;
    email: string;
    address: string;
  };
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  experience: Experience;
  awsProjects: Project[];
  internalProjects: Project[];
  skills: Skill[];
  references: Reference[];
}
