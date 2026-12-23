import type { Job, NavLink, School } from "@/types";

/** Single source of truth for site-wide text and links. */
export const site = {
  name: "Som Sokraksa",
  names: "<Som Sokraksa/>",
  tagline: "Developer & 3D enthusiast building things for the web.",
  email: "somsokraksa534@gmail.com",
  nav: [
    { href: "#about", label: "About" },
    { href: "#education", label: "Education" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ] satisfies NavLink[],
  // Edit these to your real details — they drive the hero.
  hero: {
    photo: "/Raksa.png",
    location: "Phnom Penh, Cambodia",
    role: "SETEC INSTITUTE",
    focus: "Software Developer",
    currentlyRole: "Software Developer",
    currentlyOrg: "Building the Human Resource Management System",
    latestMeta: "WEB · 2026",
    skills: "24",
    years: "1",
  },
  // About section — edit freely.
  about: {
    heading: "Software Developer suiting up to build the web.",
    bio: [
      "I'm Som Sokraksa, a Software Developer based in Phnom Penh, Cambodia, currently studying at SETEC Institute.",
      "I build full-stack web applications end to end — from clean, responsive interfaces to the APIs and data behind them. Right now I'm building a Human Resource Management System.",
      "I care about clean code, thoughtful UI/UX, and bringing interfaces to life with 3D and motion — always learning and leveling up, suit-up style.",
    ],
  },
  // Work experience, newest first. Optional: period, location, points: ["…"].
  experience: [
    {
      role: "Full Stack Developer",
      company: "EZE 1.1",
      summary:
        "I handle the Human Resource Management System, working on both sides of it: the interface people use, and the APIs and data behind it.",
    },
  ] as Job[],
  // Education, newest first. Optional: degree, period, location.
  education: [
    {
      school: "SETEC Institute",
      logo: "/setec-logo.png",
      status: "Currently studying",
      map: { lat: 11.5681528, lon: 104.8946454 },
      location: "Phnom Penh, Cambodia",
      summary:
        "I study at SETEC Institute while building real web applications, so what I learn goes straight into my projects.",
    },
  ] as School[],
  // The three plates beside the experience, top to bottom.
  stackLayers: [
    { name: "Interface", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { name: "API", tools: ["Laravel", "PHP"] },
    { name: "Data", tools: ["PostgreSQL", "MySQL", "Docker"] },
  ],
  // Skills grouped into areas. `slug` is a Simple Icons slug (cdn.simpleicons.org).
  skillGroups: [
    {
      eyebrow: "Frontend",
      title: "Frontend and App Development",
      desc: "Building interfaces people actually enjoy using — responsive, accessible and fast.",
      items: [
        { name: "React", slug: "react" },
        { name: "Next.js", slug: "nextdotjs" },
        { name: "Angular", slug: "angular" },
        { name: "TypeScript", slug: "typescript" },
        { name: "JavaScript", slug: "javascript" },
        { name: "HTML", slug: "html5" },
        { name: "C++", slug: "cplusplus" },
        { name: "React Native", slug: "react" },
      ],
    },
    {
      eyebrow: "Styling & 3D",
      title: "Styling & Motion",
      desc: "Bringing UIs to life with utility-first styling and interactive 3D on the web.",
      items: [
        { name: "Tailwind CSS", slug: "tailwindcss" },
        { name: "Bootstrap", slug: "bootstrap" },
        { name: "CSS", slug: "css" },
        { name: "Three.js", slug: "threedotjs" },
      ],
    },
    {
      eyebrow: "Backend & Tools",
      title: "Backend & Tooling",
      desc: "The server side and the tools that ship it — APIs, version control and design.",
      items: [
        { name: "Node.js", slug: "nodedotjs" },
        { name: "Laravel", slug: "laravel" },
        { name: "PHP", slug: "php" },
        { name: "FastAPI", slug: "fastapi" },
        { name: "PostgreSQL", slug: "postgresql" },
        { name: "Docker", slug: "docker" },
        { name: "Vercel", slug: "vercel" },
        { name: "Railway", slug: "railway" },
        { name: "Postman", slug: "postman" },
        { name: "Git", slug: "git" },
        { name: "GitHub", slug: "github" },
        { name: "Figma", slug: "figma" },
      ],
    },
  ],
};
