export interface ProjectImage {
  id: string;
  url: string;
  caption: string;
  type: 'render' | 'plan' | 'detail';
}

export interface ProjectData {
  title: string;
  subtitle: string;
  description: string[];
  images: ProjectImage[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface PortfolioData {
  hero: {
    name: string;
    role: string;
    manifesto: string;
    portraitUrl: string;
  };
  project: ProjectData;
  skills: {
    software: SkillCategory;
    coding: SkillCategory;
    education: {
      institution: string;
      degree: string;
      years: string;
    };
  };
  contact: {
    email: string;
    linkedin: string;
    instagram: string;
  };
}