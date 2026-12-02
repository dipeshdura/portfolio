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

export const education = [];
export const experience = [];

export const projects = [
  {
    name: "Personal Portfolio",
    description: "A responsive portfolio with a React frontend and an Express contact API backed by MongoDB.",
    technologies: ["React", "SCSS", "Express", "MongoDB"],
    source: "https://github.com/dipeshdura/portfolio",
  },
  {
    name: "MERN Auth",
    description: "A full-stack authentication project with account registration, sign-in, and profile management.",
    technologies: ["React", "Express", "MongoDB", "JWT"],
    source: "https://github.com/dipeshdura/mern-auth",
  },
  {
    name: "Estate Web App",
    description: "A real-estate browsing prototype with sample property listings, detail pages, and a Leaflet map.",
    technologies: ["React", "React Router", "Leaflet", "SCSS"],
    source: "https://github.com/dipeshdura/estate-web-app",
  },
];
