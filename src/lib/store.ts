import { create } from "zustand";

export type View = "landing" | "builder" | "preview";

interface Template {
  id: string;
  name: string;
  category: string;
  thumbnail: string;
  layout: "modern" | "minimal" | "creative" | "bold";
}

interface Project {
  title: string;
  description: string;
  tech: string;
  link: string;
}

interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

interface PortfolioData {
  name: string;
  title: string;
  bio: string;
  email: string;
  website: string;
  github: string;
  linkedin: string;
  skills: string[];
  projects: Project[];
  experience: Experience[];
  templateId: string;
  accentColor: string;
}

interface AppState {
  view: View;
  setView: (view: View) => void;
  selectedTemplate: string;
  setSelectedTemplate: (id: string) => void;
  portfolioData: PortfolioData;
  updatePortfolioData: (data: Partial<PortfolioData>) => void;
  showPaywall: boolean;
  setShowPaywall: (show: boolean) => void;
}

export const templates: Template[] = [
  {
    id: "minimal",
    name: "Minimal Clean",
    category: "Developer",
    thumbnail: "from-gray-50 to-gray-100",
    layout: "minimal",
  },
  {
    id: "modern",
    name: "Modern Developer",
    category: "Developer",
    thumbnail: "from-violet-50 to-purple-50",
    layout: "modern",
  },
  {
    id: "creative",
    name: "Creative Portfolio",
    category: "Designer",
    thumbnail: "from-amber-50 to-orange-50",
    layout: "creative",
  },
  {
    id: "bold",
    name: "Bold Statement",
    category: "General",
    thumbnail: "from-emerald-50 to-teal-50",
    layout: "bold",
  },
  {
    id: "dark",
    name: "Dark Mode",
    category: "Developer",
    thumbnail: "from-gray-800 to-gray-900",
    layout: "modern",
  },
  {
    id: "elegant",
    name: "Elegant Classic",
    category: "General",
    thumbnail: "from-rose-50 to-pink-50",
    layout: "minimal",
  },
];

const defaultPortfolioData: PortfolioData = {
  name: "",
  title: "Full Stack Developer",
  bio: "Passionate about building beautiful, functional web applications. Specializing in React, Next.js, and modern web technologies.",
  email: "",
  website: "",
  github: "",
  linkedin: "",
  skills: ["React", "TypeScript", "Node.js", "Next.js", "Tailwind CSS", "PostgreSQL"],
  projects: [
    {
      title: "Project Alpha",
      description: "A full-stack web application built with Next.js and PostgreSQL",
      tech: "Next.js, PostgreSQL, Tailwind",
      link: "",
    },
    {
      title: "Project Beta",
      description: "A mobile-first e-commerce platform with real-time features",
      tech: "React Native, Firebase",
      link: "",
    },
  ],
  experience: [
    {
      company: "Tech Company",
      role: "Senior Developer",
      period: "2023 - Present",
      description: "Leading frontend development for the core product.",
    },
  ],
  templateId: "minimal",
  accentColor: "#7c3aed",
};

export const useAppStore = create<AppState>((set) => ({
  view: "landing",
  setView: (view) => set({ view }),
  selectedTemplate: "minimal",
  setSelectedTemplate: (id) =>
    set({
      selectedTemplate: id,
      portfolioData: { ...defaultPortfolioData, templateId: id },
    }),
  portfolioData: defaultPortfolioData,
  updatePortfolioData: (data) =>
    set((state) => ({
      portfolioData: { ...state.portfolioData, ...data },
    })),
  showPaywall: false,
  setShowPaywall: (show) => set({ showPaywall: show }),
}));
