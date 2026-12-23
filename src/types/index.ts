export type Project = {
  title: string;
  description: string;
  /** Picture in /public, e.g. "/project/hrms.png". 3200×1680 fits the frame exactly. */
  image?: string;
  type?: string;
  year?: string;
  status?: string;
  stack?: string[];
  /** Live demo address, or "soon" for an inactive button. Hidden when left out. */
  href?: string;
  /** GitHub address, or "soon" for an inactive button. Hidden when left out. */
  repo?: string;
};

export type Job = {
  role: string;
  company: string;
  summary: string;
  /** For example "Jan 2026 – Present". Hidden when left out. */
  period?: string;
  location?: string;
  /** What you built or improved, one line each. */
  points?: string[];
};

export type School = {
  school: string;
  /** Logo in /public with a transparent background. */
  logo?: string;
  /** Short label at the top of the tile, such as "Currently studying". */
  status: string;
  summary: string;
  /** For example "Bachelor of Computer Science". Shown under the school name. */
  degree?: string;
  /** Map pin. Leave out to hide the map. */
  map?: { lat: number; lon: number };
  period?: string;
  location?: string;
};

export type NavLink = {
  href: string;
  label: string;
};
