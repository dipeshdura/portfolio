import {
  SiBootstrap, SiCss3, SiDocker, SiExpo, SiExpress, SiGit, SiGithub, SiHtml5,
  SiJavascript, SiMongodb, SiMongoose, SiN8N, SiNextdotjs, SiNodedotjs,
  SiPostgresql, SiPostman, SiPython, SiReact, SiRedis, SiRender, SiSass,
  SiSupabase, SiThreedotjs, SiVite,
} from "react-icons/si";
import { TbApi, TbBrandReactNative, TbSql } from "react-icons/tb";
import dashboardScreenshot from "./assets/projects/durax-ai-dashboard.webp";
import duraxIllustration from "./assets/projects/durax.svg";
import duraBootstrapScreenshot from "./assets/projects/dura-bootstrap.webp";
import facebookCloneScreenshot from "./assets/projects/facebook-clone.webp";
import portfolioScreenshot from "./assets/projects/portfolio.webp";
import walletExpoIllustration from "./assets/projects/wallet-expo.svg";
import youtubeCloneScreenshot from "./assets/projects/youtube-clone.webp";

export const siteDescription = "Portfolio of Dipesh Dura, a full-stack developer building web applications with React, Node.js, Express, and MongoDB.";

export const socialLinks = [
  { name: "GitHub", url: import.meta.env.VITE_GITHUB },
  { name: "LinkedIn", url: import.meta.env.VITE_LINKEDIN },
].filter(({ url }) => /^https:\/\//i.test(url || ""));

export const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim();

export const skillGroups = [
  {
    name: "Programming Languages",
    skills: [["JavaScript", SiJavascript], ["Python", SiPython], ["HTML", SiHtml5], ["CSS", SiCss3], ["SQL", TbSql]],
  },
  {
    name: "Frontend Development",
    skills: [
      ["React", SiReact], ["Next.js", SiNextdotjs], ["React Native", TbBrandReactNative], ["Expo", SiExpo],
      ["SCSS", SiSass], ["Bootstrap", SiBootstrap], ["Three.js", SiThreedotjs],
    ],
  },
  {
    name: "Backend Development",
    skills: [["Node.js", SiNodedotjs], ["Express.js", SiExpress], ["REST APIs", TbApi]],
  },
  {
    name: "Database and Storage",
    skills: [
      ["MongoDB", SiMongodb], ["PostgreSQL", SiPostgresql], ["Supabase", SiSupabase],
      ["Redis", SiRedis], ["Mongoose", SiMongoose],
    ],
  },
  {
    name: "Development and Deployment",
    skills: [
      ["Git", SiGit], ["GitHub", SiGithub], ["Docker", SiDocker], ["Vite", SiVite],
      ["Render", SiRender], ["n8n", SiN8N], ["Postman", SiPostman],
    ],
  },
];

export const education = [
  {
    name: "MSc Global IT Engineering",
    organization: "Kyungsung University, Busan, South Korea",
    dates: "September 2026 – Present",
    description: "Currently studying",
  },
  {
    name: "BSc (Hons) Computer Systems Engineering",
    organization: "University of Sunderland",
    dates: "Awarded July 2025",
    description: "Second Class Honours",
  },
];

export const experience = [
  {
    name: "Full Stack Web Development Intern",
    organization: "Tivra Institute of IT Training Center",
    dates: "August 2025 – January 2026",
    description: "Completed 180 hours of full-stack web development training.",
  },
];

export const personalProjects = [
  {
    name: "App Developer",
    organization: "DURAX",
    dates: "Ongoing personal project",
    description: "Developing a social commerce application with product listings, search, and social features.",
  },
];

export const projects = [
  {
    name: "DURAX",
    description: "An ongoing social commerce app combining shopping and product discovery with seller stores, social posts, stories, and reels. A separate dashboard supports seller workflows.",
    technologies: ["React Native", "Expo", "Redux Toolkit", "Express", "Supabase", "PostgreSQL", "Next.js"],
    preview: {
      src: duraxIllustration,
      alt: "DURAX illustration linking a shopping bag with storefront, chat, and video symbols",
      illustration: true,
    },
    status: ["In Development", "Private Repository"],
    flagship: true,
    featured: true,
  },
  {
    name: "DURAX AI Dashboard",
    category: "Artificial Intelligence & Automation",
    description: "A dashboard for tracking AI-assisted development tasks across DURAX. Operators can review plans, check evidence of completed work, and see which tasks need a manual handoff.",
    technologies: ["Node.js", "JavaScript", "HTML", "CSS", "Render"],
    preview: {
      src: dashboardScreenshot,
      alt: "DURAX AI Dashboard operator sign-in screen",
      monochrome: true,
    },
    status: ["Deployed", "Restricted Access"],
    featured: true,
  },
  {
    name: "Personal Portfolio",
    description: "A responsive portfolio with a React frontend and an Express contact API backed by MongoDB.",
    technologies: ["React", "SCSS", "Express", "MongoDB"],
    source: "https://github.com/dipeshdura/portfolio",
    demo: "https://dipesh-portfolio-e8g5.onrender.com/",
    preview: { src: portfolioScreenshot, alt: "Personal Portfolio homepage with a monochrome introduction and portrait" },
    featured: true,
  },
  {
    name: "Facebook Clone",
    description: "A React prototype of a social feed, with sample posts, a stories reel, and sidebar navigation.",
    technologies: ["React", "Vite", "CSS Modules", "Font Awesome"],
    source: "https://github.com/dipeshdura/facebook-clone",
    demo: "https://facebook-clone-sh84.onrender.com/",
    preview: { src: facebookCloneScreenshot, alt: "Local Facebook Clone prototype with a sample feed, stories, and sidebar navigation" },
  },
  {
    name: "Wallet Expo",
    description: "A mobile expense tracker for adding income and expenses, viewing balances, and managing recent transactions.",
    technologies: ["React Native", "Expo", "Express", "Clerk", "Neon Postgres", "Upstash Redis"],
    source: "https://github.com/dipeshdura/wallet-expo",
    preview: {
      src: walletExpoIllustration,
      alt: "Wallet Expo illustration with incoming and outgoing arrows above a transaction list",
      illustration: true,
    },
  },
  {
    name: "DuraBootstrap",
    description: "A multi-page programming-themed website with a carousel, topic cards, and a contact form layout.",
    technologies: ["HTML", "CSS", "Bootstrap 4"],
    source: "https://github.com/dipeshdura/DuraBootstrap",
    demo: "https://dipeshdura.github.io/DuraBootstrap/",
    preview: { src: duraBootstrapScreenshot, alt: "DuraBootstrap homepage with its programming carousel, navigation, and topic cards" },
  },
  {
    name: "YouTube Clone",
    description: "An HTML and CSS exercise recreating a video browsing layout with a header, sidebar, and thumbnail grid.",
    technologies: ["HTML", "CSS"],
    source: "https://github.com/dipeshdura/YoutubeClone",
    demo: "https://dipeshdura.github.io/YoutubeClone/html%20and%20css%20dipeshdura/youtubeClone/youtube.html",
    preview: { src: youtubeCloneScreenshot, alt: "YouTube Clone exercise showing its video thumbnail grid, sidebar, and search bar" },
  },
];
