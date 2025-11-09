export interface Experience {
  title: string;
  company: string;
  dateRange: string;
  description: string;
  bullets?: string[];
  location?: string;
}

export interface Education {
  degree: string;
  institution: string;
  dateRange: string;
  description: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

