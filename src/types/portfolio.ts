export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: 'AI Automation' | 'AI Agents' | 'Vibe Coding' | 'AI SaaS';
  thumbnail: string;
  screenshots: string[];
  description: string;
  businessProblem: string;
  solution: string;
  architecture: string[];
  workflowSteps: string[];
  keyFeatures: string[];
  toolsUsed: string[];
  aiComponents: string[];
  outcomes: string[];
  challenges: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  level: number; // 0 - 100
  iconName: string;
  description: string;
  tags: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: Skill[];
}

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  content: string;
  coverImage: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: string;
  category: 'AI Automation' | 'AI Agents' | 'Vibe Coding' | 'Software Engineering' | 'Productivity';
  tags: string[];
  featured?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface StatItem {
  label: string;
  value: string;
  sublabel: string;
  icon: string;
}

export interface PersonalDetails {
  name: string;
  brandName: string;
  title: string;
  bio: string;
  location: string;
  address: string;
  phone: string;
  email: string;
  socials: {
    facebook: string;
    linkedin: string;
    github: string;
  };
  resumeUrl: string;
}
