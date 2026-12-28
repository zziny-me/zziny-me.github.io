export interface Study {
  title: string;
  problem: string;
  solution: string[];
  achievements: string[];
}

export interface Project {
  cases?: Study[];
  story?: {
    opening: string;
    question: string;
    closing: string;
    linkLabel: string;
    sections?: { title: string; body: string; image?: NonNullable<Project["gallery"]>[number] }[];
  };
  id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
  github: string;
  type: string;
  imageUrl?: string;
  gallery?: Array<{
    src: string;
    alt: string;
    caption?: string;
    width: number;
    height: number;
  }>;
  icon?: string;
  company?: string;
  period?: string;
  contribution?: string;
  details?: {
    overview: string;
    role: string[];
    stack: string[];
    features: string[];
    problemSolving?: string[];
    achievements: string[];
    problem?: string[];
    solution?: string[];
  };
}

export interface ProjectContent {
  sectionTitle: string;
  sectionSubtitle: string;
  technologies: string;
  links: string;
  liveDemo: string;
  github: string;
  overview: string;
  role: string;
  features: string;
  problem: string;
  solution: string;
  achievements: string;
  problemSolving: string;
  company: string;
  period: string;
  contribution: string;
}
