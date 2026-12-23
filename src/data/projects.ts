import type { Project } from "@/types";

/*
 * Every field except title and description is optional; anything left out is
 * simply not shown. A complete entry also has:
 *
 *   image: "/project/hrms.png",         // file in public/project/, 3200×1680 fits best
 *   stack: ["Next.js", "PostgreSQL"],
 *   href: "https://…",                  // live demo, or "soon" for an inactive button
 *   repo: "https://github.com/…",       // GitHub, or "soon"
 */
export const projects: Project[] = [
  {
    title: "Find Job",
    description:
      "A job board that connects job seekers with employers. Seekers search openings, save the ones they like and track their applications. Employers post jobs, review applicants and message them, and admins manage users, companies and reports.",
    image: "/project/Find Job banner@2x.png",
    type: "Full-stack web app",
    year: "2026",
    status: "In development",
    stack: ["React", "Tailwind CSS", "Laravel", "PHP", "MySQL"],
    href: "soon", // paste the live demo address here
    repo: "https://github.com/somsokraksa534-afk/ETEC_JOB",
  },
  {
    title: "E-Commerce Shop",
    description:
      "An online shop where customers browse and filter products, save favourites to a wishlist, fill a cart and check out. It includes customer accounts, product pages and a dark mode.",
    image: "/project/Shop banner@2x.png",
    type: "Frontend web app",
    year: "2026",
    status: "Live",
    stack: ["React", "Tailwind CSS", "Vite", "Framer Motion"],
    href: "https://e-commerce-delta-vert.vercel.app",
    repo: "https://github.com/somsokraksa534-afk/e_commerce",
  },
  {
    title: "Movie Website",
    description:
      "A website for discovering movies. Visitors search for a title, browse trending, popular and top-rated films or explore by genre, then open any movie to see its rating and details. The movie data comes from the TMDB API.",
    image: "/project/Movie website banner@2x.png",
    type: "Frontend web app",
    year: "2026",
    status: "Live",
    stack: ["React", "Tailwind CSS", "Vite", "TMDB API"],
    href: "https://website-movie1.vercel.app",
    repo: "https://github.com/somsokraksa534-afk/website-movie",
  },
  {
    title: "Raksa Phone Sale",
    description:
      "A website for a phone shop in Phnom Penh, in Khmer and English. Visitors browse iPhone, Samsung, Oppo, Vivo and Huawei phones, along with earphones, smartwatches, speakers and power banks, then contact the shop to buy.",
    image: "/project/Phone shop banner@2x.png",
    type: "Multi-page website",
    year: "2025",
    status: "Live",
    stack: ["HTML", "CSS"],
    href: "https://website-phone.vercel.app",
    repo: "https://github.com/somsokraksa534-afk/Website-phone-",
  },
];
