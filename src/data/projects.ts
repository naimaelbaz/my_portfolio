import hypertubeCover from "@/assets/hypertube/cover.png";
import GomokuCover from "@/assets/gomoku/cover.png";
import pingpongCover from "@/assets/pingpong/cover.png";
import iotCover from "@/assets/iot/cover.png";
import cloud1Cover from "@/assets/cloud-1/cover.png";
import cloud1img from "@/assets/cloud-1/cloud1img.png";
import swiftyCover from "@/assets/swifty-protein/cover.png";
import plakkarCover from "@/assets/plakkar/cover.png";
import bgpCover from "@/assets/bgp/cover.png";
// import projectFallback from "@/assets/project-1.jpg";

import {
  Atom,
  BrainCircuit,
  Boxes,
  Cloud,
  Film,
  Gamepad2,
  ShoppingBag,
  type LucideIcon,
  Network,
} from "lucide-react";

/*** Hypertube Screenshots ***/
const hypertubeShots = Object.entries(
  import.meta.glob<string>("/src/assets/hypertube/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),
).map(([, url]) => url);

/*** Gomoku Screenshots ***/
const GomokuShots = Object.entries(
  import.meta.glob<string>("/src/assets/gomoku/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),).map(([, url]) => url);

/*** Ping Pong Screenshots ***/
const PingPongShots = Object.entries(
  import.meta.glob<string>("/src/assets/pingpong/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),).map(([, url]) => url);

/*** IoT Screenshots ***/
const IotShots = Object.entries(
  import.meta.glob<string>("/src/assets/iot/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),
).map(([, url]) => url);

/*** Swifty Protein Screenshots ***/
const swiftyShots = Object.entries(
  import.meta.glob<string>("/src/assets/swifty-protein/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),).map(([, url]) => url);

/*** Plakkar Screenshots ***/
const plakkarShots = Object.entries(
  import.meta.glob<string>("/src/assets/plakkar/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),).map(([, url]) => url);

/*** BGP Screenshots ***/
const bgpScreenshots = Object.entries(
  import.meta.glob<string>("/src/assets/bgp/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),).map(([, url]) => url);

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  type: string;
  year: string;
  stack: string[];
  highlights: string[];
  coverImage: string;
  screenshots?: string[];
  repo?: string;
  live?: string;
  linkedin?: string;
};

export const projects: Project[] = [
  {
    slug: "hypertube",
    title: "Hypertube",
    tagline: "Search a movie, press play, and stream it while it downloads.",
    description:
      "A full-stack media platform that downloads videos over BitTorrent on the server and streams them to the browser as they arrive. Formats browsers can't play natively, such as MKV and AVI, are transcoded on the fly with FFmpeg.",
    type: "Full-stack · web application",
    icon: Film,
    year: "2026",
    stack: [
      "TypeScript", "Next.js", "React", "Tailwind CSS v4",
      "Node.js", "Express", "MongoDB", "Passport.js", "FFmpeg", "BitTorrent",
    ],
    highlights: [
      "Built movie search with merged, deduplicated and paginated results",
      "Built comments and replies, ratings and the wishlist logic",
      "Streaming while downloading, with real-time transcoding and subtitles",
      "Sign-in with email, 42 or Google, and automatic cleanup of cached torrents",
    ],
    coverImage: hypertubeCover,
    screenshots: hypertubeShots,
    repo: "https://github.com/Abdellah-ElKacem/The-Hypertube",
    linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7502442238673813505/",
  },

  {
    slug: "gomoku",
    title: "Gomoku",
    tagline: "Play Gomoku against an AI that thinks ahead, or against a friend.",
    description:
      "A Gomoku game built for the 42 Gomoku project, played in a web interface. The AI opponent is written in C++ using the Minimax family of algorithms, and the game implements captures, the double-three restriction and endgame capture rules on a 19x19 board.",
    type: "AI Game · Web application",
    icon: BrainCircuit,
    year: "2026",
    stack: [
      "C++", "React", "Node.js", "JavaScript", "SQLite",
    ],
    highlights: [
      "AI opponent in C++ with three difficulty levels and a timer showing its search time",
      "Full rule set: captures, win by 10 stones, endgame capture and no double-three",
      "Hotseat mode with a move-suggestion button, plus AI vs AI mode",
      "User accounts, game history and a leaderboard",
    ],
    coverImage: GomokuCover,
    screenshots: GomokuShots,
    repo: "https://github.com/ylachhab/Gomoku",
    linkedin: "", // not posted yet
  },
  {
    slug: "pingpong-game-platform",
    title: "Ping Pong",
    tagline: "Real-time multiplayer Pong platform with chat and live matchmaking.",
    description:
      "A single-page web application where players sign in, chat, and play Pong against each other in real time. Matches, tournaments, and presence are synchronized over WebSockets with an authoritative game loop on the server.",
    type: "ping-pong game · web application",
    icon: Gamepad2,
    year: "2025",
    stack: ["TypeScript", "React", "Node.js", "WebSocket", "PostgreSQL"],
    highlights: [
      "Authoritative server game loop for fair play",
      "Live chat, friends, and presence indicators",
      "Tournament brackets with match history",
    ],
    coverImage: pingpongCover,
    screenshots: PingPongShots,
    repo: "https://github.com/isadri/transcendence",
    linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7301987325419339776/",
  },
  {
    slug: "swifty-protein",
    title: "Swifty Protein",
    tagline: "Explore chemical ligand molecules in 3D, right from your phone.",
    description:
      "A cross-platform Flutter app for interactive 3D visualization of ligand structures from the RCSB Protein Data Bank. It fetches .cif files, parses atoms and bonds asynchronously, and renders them with CPK coloring and touch gestures. Access is protected by biometric login, and the app locks itself again whenever it returns from the background.",
    type: "mobile app · 3D visualization",
    icon: Atom,
    year: "2025",
    stack: ["Flutter", "Dart", "Firebase"],
    highlights: [
      "Interactive 3D viewer with rotate, zoom, pan and tap-to-inspect atoms",
      "Four display modes: Ball-and-Stick, Space-Filling, Wireframe and Stick",
      "Face ID / Touch ID login with password fallback, and auto-lock on resume",
      "Search, favorites, side-by-side comparison, offline cache and snapshot sharing",
    ],
    coverImage: swiftyCover,
    screenshots: swiftyShots,
    repo: "https://github.com/naimaelbaz/swifty-protein",
  },
  {
    slug: "inception-of-things",
    title: "Inception of Things",
    tagline: "Kubernetes clusters and GitOps deployment built from scratch.",
    description:
      "An introduction to Kubernetes through three hands-on parts: a K3s cluster of virtual machines provisioned with Vagrant, several web applications routed through an Ingress, and a K3d cluster running Argo CD for continuous deployment from a Git repository.",
    type: "system · DevOps",
    icon: Boxes,
    year: "2026",
    stack: ["Kubernetes", "K3s", "K3d", "Vagrant", "Argo CD", "Docker", "Bash"],
    highlights: [
      "K3s server and agent nodes provisioned automatically with Vagrant",
      "Multiple apps served behind an Ingress by hostname",
      "GitOps pipeline with Argo CD syncing from a Git repository",
    ],
    coverImage: iotCover,
    screenshots: IotShots,
    repo: "https://github.com/naimaelbaz/Inception-of-things",
  },
  {
    slug: "plakkar",
    title: "Plakkar",
    tagline: "A modern fashion marketplace to discover, buy and sell pre-loved items.",
    description:
      "A mobile marketplace app designed to connect buyers and sellers through a seamless fashion shopping experience. During my Frontend UX/UI internship at Digitaliftup, I worked on designing the application interfaces in Figma and developing cross-platform mobile front ends using Flutter. The project covers product discovery, search and filtering, product details, seller profiles, item listing, order management and payment experiences.",
    type: "mobile app · marketplace · UX/UI design",
    icon: ShoppingBag,
    year: "2025",
    stack: ["Flutter", "Dart", "Figma"],
    highlights: [
      "Designed intuitive shopping interfaces and user flows in Figma",
      "Product browsing with categories, brands, search and filters",
      "Product details, seller profiles and make-an-offer interactions",
      "Seller dashboard, item listing and sales management",
      "Order tracking and payment-related interfaces",
      "Developed cross-platform mobile front ends using Flutter",
    ],
    coverImage: plakkarCover,
    screenshots: plakkarShots,
  },
  {
    slug: "bgp-at-the-doors-of-autonomous-systems",
    title: "BGP At Doors of Autonomous Systems",
    tagline: "A GNS3 network project for VXLAN and BGP EVPN routing.",
    description:
      "A hands-on network administration project built with GNS3 and Docker. It progresses from custom routing containers to static and multicast VXLAN networks, then a BGP EVPN data-center topology using OSPF and route reflection.",
    type: "network · system",
    icon: Network,
    year: "2026",
    stack: ["GNS3", "Docker", "FRRouting", "BGP", "OSPF", "VXLAN", "EVPN", "Bash"],
    highlights: [
      "Alpine host and FRRouting containers with BGP, OSPF, and IS-IS support",
      "Static and multicast VXLAN networks using bridge br0 and VNI 10",
      "BGP EVPN topology with VTEPs, iBGP, route reflection, and automatic MAC route discovery",
    ],
    coverImage: bgpCover,
    screenshots: bgpScreenshots,
    repo: "https://github.com/naimaelbaz/Bgp-at-the-Doors-of-Autonomous-Systems-is-Simple",
  },
  {
    slug: "cloud-1",
    title: "Cloud-1",
    tagline: "A WordPress stack deployed to a cloud server with a single Ansible command.",
    description:
      "Automated deployment of a full WordPress website on a cloud server. NGINX with TLS, WordPress and MariaDB each run in their own Docker container, and an Ansible playbook installs Docker, copies the project, builds the images and starts everything on a fresh Ubuntu server in about ten minutes.",
    type: "system · DevOps",
    icon: Cloud,
    year: "2025",
    stack: ["Ansible", "Docker", "Docker Compose", "NGINX", "WordPress", "MariaDB", "Bash"],
    highlights: [
      "Ansible playbook that takes a bare Ubuntu server to a running site",
      "One process per container, built from custom Dockerfiles",
      "TLS-enabled NGINX, with data persistence and auto-restart after a reboot",
      "Environment-based configuration with secrets kept out of the repository",
    ],
    coverImage: cloud1Cover,
    screenshots: [cloud1Cover, cloud1img],
    repo: "https://github.com/naimaelbaz/cloud-1",
  },
];

