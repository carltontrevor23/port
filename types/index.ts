export type ProjectCategory =
  | "Full Stack"
  | "Backend"
  | "Frontend"
  | "AI & Automation"
  | "Business Projects";
export type Project = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  role: string;
  solution: string;
  architecture: string;
  technologies: string[];
  features: string[];
  challenges: string;
  lessons: string;
  category: ProjectCategory[];
  status: string;
  featured: boolean;
  image: string;
  imageAlt: string;
  github?: string;
  demo?: string;
};
export type Experience = {
  role: string;
  organisation: string;
  dates: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies?: string[];
};
