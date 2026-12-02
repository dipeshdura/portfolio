import duraBootstrapScreenshot from "./assets/projects/dura-bootstrap.jpg";
import portfolioScreenshot from "./assets/projects/portfolio.jpg";
import youtubeCloneScreenshot from "./assets/projects/youtube-clone.jpg";

export const siteDescription = "Portfolio of Dipesh Dura, a full-stack developer building web applications with React, Node.js, Express, and MongoDB.";

export const socialLinks = [
  { name: "GitHub", url: import.meta.env.VITE_GITHUB },
  { name: "LinkedIn", url: import.meta.env.VITE_LINKEDIN },
].filter(({ url }) => /^https:\/\//i.test(url || ""));

export const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim();

export const skillGroups = [
  { name: "Frontend", skills: ["JavaScript", "React", "HTML", "CSS", "SCSS"] },
  { name: "Backend", skills: ["Node.js", "Express", "REST APIs", "MongoDB", "Mongoose"] },
  { name: "Tools", skills: ["Git", "GitHub", "Postman", "Render"] },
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
    name: "Personal Portfolio",
    description: "A responsive portfolio with a React frontend and an Express contact API backed by MongoDB.",
    technologies: ["React", "SCSS", "Express", "MongoDB"],
    source: "https://github.com/dipeshdura/portfolio",
    demo: "https://frontend-468f.onrender.com/",
    screenshot: portfolioScreenshot,
    featured: true,
  },
  {
    name: "MERN Auth",
    description: "A full-stack authentication project with account registration, sign-in, and profile management.",
    technologies: ["React", "Express", "MongoDB", "JWT"],
    source: "https://github.com/dipeshdura/mern-auth",
    featured: true,
  },
  {
    name: "Estate Web App",
    description: "A real-estate browsing prototype with sample property listings, detail pages, and a Leaflet map.",
    technologies: ["React", "React Router", "Leaflet", "SCSS"],
    source: "https://github.com/dipeshdura/estate-web-app",
  },
  {
    name: "Facebook Clone",
    description: "A React prototype of a social feed, with sample posts, a stories reel, and sidebar navigation.",
    technologies: ["React", "Vite", "CSS Modules", "Font Awesome"],
    source: "https://github.com/dipeshdura/facebook-clone",
  },
  {
    name: "Wallet Expo",
    description: "A mobile expense tracker for adding income and expenses, viewing balances, and managing recent transactions.",
    technologies: ["React Native", "Expo", "Express", "Clerk", "Neon Postgres", "Upstash Redis"],
    source: "https://github.com/dipeshdura/wallet-expo",
    featured: true,
  },
  {
    name: "Bookworm React Native",
    description: "The public repository contains links to backend and mobile commits. Their source is unavailable for review.",
  },
  {
    name: "DuraBootstrap",
    description: "A multi-page programming-themed website with a carousel, topic cards, and a contact form layout.",
    technologies: ["HTML", "CSS", "Bootstrap 4"],
    source: "https://github.com/dipeshdura/DuraBootstrap",
    demo: "https://dipeshdura.github.io/DuraBootstrap/",
    screenshot: duraBootstrapScreenshot,
  },
  {
    name: "iDiscuss",
    description: "The public repository is empty. Project details and source code are unavailable.",
  },
  {
    name: "YouTube Clone",
    description: "An HTML and CSS exercise recreating a video browsing layout with a header, sidebar, and thumbnail grid.",
    technologies: ["HTML", "CSS"],
    source: "https://github.com/dipeshdura/YoutubeClone",
    demo: "https://dipeshdura.github.io/YoutubeClone/html%20and%20css%20dipeshdura/youtubeClone/youtube.html",
    screenshot: youtubeCloneScreenshot,
  },
];
