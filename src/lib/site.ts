import type { NavLink } from "@/types";

/** Single source of truth for site-wide text and links. */
export const site = {
  name: "Som Sokraksa",
  tagline: "Developer & 3D enthusiast building things for the web.",
  email: "you@example.com",
  nav: [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ] satisfies NavLink[],
  // Edit these to your real details — they drive the hero.
  hero: {
    photo: "/Raksa.png",
    // Alternate "Iron Man" portrait for the switch. Drop a transparent PNG here.
    photoAlt: "/Raksa_ironman.png",
    location: "Phnom Penh, Cambodia",
    role: "SETEC INSTITUTE",
    focus: "Software Developer",
    currentlyRole: "Software Developer",
    currentlyOrg: "Building the Human Resource Management System",
    latestMeta: "WEB · 2026",
    skills: "23",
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
  // Skills grouped into areas. `slug` is a Simple Icons slug (cdn.simpleicons.org).
  skillGroups: [
    {
      eyebrow: "Frontend",
      title: "Frontend Development",
      desc: "Building interfaces people actually enjoy using — responsive, accessible and fast.",
      items: [
        { name: "React", slug: "react" },
        { name: "Next.js", slug: "nextdotjs" },
        { name: "Angular", slug: "angular" },
        { name: "TypeScript", slug: "typescript" },
        { name: "JavaScript", slug: "javascript" },
        { name: "HTML", slug: "html5" },
        { name: "C++", slug: "cplusplus" },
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
