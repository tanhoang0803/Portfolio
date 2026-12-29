export interface Project {
  id: string;
  title: string;
  description: string;
  techTags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  notes?: { title: string; text: string }[];
  image?: { src: string; alt: string };
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}
