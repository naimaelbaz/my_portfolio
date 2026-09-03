import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  role: string;
  year: string;
  stack: string[];
  highlights: string[];
  image: string;
  repo?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "inception",
    title: "Inception",
    tagline: "Multi-service infrastructure built from scratch with Docker.",
    description:
      "A full containerized web infrastructure orchestrated with Docker Compose: NGINX with TLS, WordPress on PHP-FPM, and a MariaDB database, each in its own image built from scratch with hardened configuration and persistent volumes.",
    role: "System / DevOps",
    year: "2025",
    stack: ["Docker", "Docker Compose", "NGINX", "MariaDB", "Bash"],
    highlights: [
      "Custom Dockerfiles with no ready-made images",
      "TLS termination and secrets kept out of the repository",
      "Persistent volumes and an isolated internal network",
    ],
    image: project3,
  },
  {
    slug: "ft-transcendence",
    title: "ft_transcendence",
    tagline: "Real-time multiplayer Pong platform with chat and live matchmaking.",
    description:
      "A single-page web application where players sign in, chat, and play Pong against each other in real time. Matches, tournaments, and presence are synchronized over WebSockets with an authoritative game loop on the server.",
    role: "Full-stack",
    year: "2025",
    stack: ["TypeScript", "React", "Node.js", "WebSocket", "PostgreSQL"],
    highlights: [
      "Authoritative server game loop for fair play",
      "Live chat, friends, and presence indicators",
      "Tournament brackets with match history",
    ],
    image: project2,
  },
  {
    slug: "analytics-dashboard",
    title: "Analytics Dashboard",
    tagline: "A data-dense dashboard turning raw metrics into clear decisions.",
    description:
      "A responsive analytics interface with filterable charts, cohort tables, and export flows. Built around a reusable component system so new metric views can be added without touching the layout shell.",
    role: "Front-end & UI",
    year: "2024",
    stack: ["React", "TypeScript", "Tailwind CSS", "REST API"],
    highlights: [
      "Reusable chart and table primitives",
      "Fully responsive from mobile to ultra-wide",
      "Keyboard-accessible filters and dialogs",
    ],
    image: project1,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
