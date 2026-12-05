import projects from "../data/projects.json";

export const me = {
  name: "Gimshan Menaka",
  shortName: "Gimshan",
  email: "shang71111@gmail.com",
  phone: "+94 77 571 2096",
  linkedin: "https://www.linkedin.com/in/gimashanmenaka",
  github: "https://github.com/GimshanMkarunarathna",
  tiktok: "", // add your TikTok profile URL when available
  whatsapp: "https://wa.me/94775712096",
  site: "https://gimshan-menaka.vercel.app",
  resume: "/Gimshan_Resume.pdf", // add the PDF to /public to enable downloads
  photo: "/images/shan-1024.webp",
  photoSrcSet: "/images/shan-640.webp 640w, /images/shan-1024.webp 1024w, /images/shan-1532.webp 1532w",
  summary:
    "Multidisciplinary designer and front-end developer building intuitive digital products — with a creative marketing lens across content, brand, and campaigns.",
  location: "Colombo, Sri Lanka",
  availability: "Available for freelance & collaborations",
  roles: ["UI/UX Designer", "Front-End Developer", "Digital Marketing & Creative Content"],
  figma:
    "https://www.figma.com/design/Igb1weSQTUSBkN7CqZJRGV/Go-Lanka-App-UI---H-Gimshan-Menaka-Karunarathna?node-id=3185-7271&t=ENZc4oZUy4FaTPt3-1",
};

export type ProjectLink = { label: string; url: string };

// Optional case-study depth. EVERY field is optional and is rendered only when
// provided. No research finding, user quote, feature, or outcome is ever
// fabricated; missing sections are simply not shown.
export type CaseStudy = {
  context?: string; // brief / challenge framing, verified
  problem?: string; // explicitly sourced problem statement
  users?: string[]; // target-user groups, verified
  research?: string[]; // real findings, clearly sourced; NOT invented
  wireframes?: { src: string; caption?: string }[]; // local assets under /public
  flows?: { src: string; caption?: string }[]; // user-flow diagrams, local assets
  designSystem?: { src?: string; notes?: string[] }; // tokens/components + notes
  prototype?: { url: string; label?: string }; // Figma or web prototype link
  outcome?: string; // verified result; no invented metrics
  metrics?: { label: string; value: string; note?: string }[]; // verified numbers only
  deliverables?: string[]; // what was produced
};

export type Project = {
  id: string;
  type: "dev" | "design";
  title: string;
  images: string[];
  video?: string;
  code?: string;
  tags: string[];
  summary?: string;
  description?: string;
  role?: string;
  year?: string;
  process?: string[];
  links?: ProjectLink[];
  featured?: boolean;
  caseStudy?: CaseStudy;
};

export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  summary: string;
  tags: string[];
  current?: boolean;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
};

export const all = projects as Project[];
export const devProjects = all.filter((p) => p.type === "dev");
export const designProjects = all.filter((p) => p.type === "design");

// Only verified experience is listed here. Add new entries as they happen.
export const experience: ExperienceItem[] = [
  {
    period: "Present",
    role: "Designer",
    org: "Hackathon Hub & AIS",
    summary:
      "Spearheading design for high-energy tech events and applying design thinking to drive technology innovation.",
    tags: ["UI/UX Design", "Design Thinking"],
    current: true,
  },
];

// Add real client or mentor testimonials here. The section stays hidden while empty.
export const testimonials: Testimonial[] = [];

export type Discipline = {
  id: "design" | "development" | "marketing";
  index: string;
  eyebrow: string;
  title: string;
  accent: string;
  lead: string;
  capabilities: { name: string; detail: string }[];
  featuredId?: string;
  note?: string;
};

// Capabilities describe what is actually offered. No client, result, or metric
// claims are stored here — those must be added only when verified.
export const disciplines: Discipline[] = [
  {
    id: "design",
    index: "01",
    eyebrow: "DISCIPLINE",
    title: "UI/UX",
    accent: "Design",
    lead:
      "End-to-end product design: research, structure, interface, and prototype. I turn ambiguous problems into clear, usable flows before a line of code is written.",
    capabilities: [
      { name: "Web application design", detail: "Responsive product interfaces and marketing pages." },
      { name: "Mobile application design", detail: "iOS and Android patterns, navigation, and states." },
      { name: "Dashboard design", detail: "Data-dense views that stay readable under pressure." },
      { name: "Figma prototypes", detail: "Clickable flows for testing and stakeholder review." },
      { name: "Wireframes", detail: "Low-fidelity structure before visual polish." },
      { name: "User flows", detail: "Task paths, edge cases, and decision points." },
      { name: "Design systems", detail: "Reusable components, tokens, and documentation." },
    ],
    featuredId: "ui-movie",
  },
  {
    id: "development",
    index: "02",
    eyebrow: "DISCIPLINE",
    title: "Front-End",
    accent: "Development",
    lead:
      "Production front-ends built on React and Next.js, with a focus on responsive layout, accessibility, and performance — plus cross-platform Flutter builds.",
    capabilities: [
      { name: "React & Next.js", detail: "App Router, server components, and clean state." },
      { name: "Responsive front-ends", detail: "Mobile-first layouts that hold up on every screen." },
      { name: "TypeScript", detail: "Typed data models and safer refactors." },
      { name: "Flutter", detail: "Cross-platform mobile builds with Firebase." },
      { name: "API integration", detail: "REST and real-time data wired into the UI." },
      { name: "Performance & accessibility", detail: "Semantic markup, keyboard paths, image budgets." },
      { name: "Version control", detail: "Git and GitHub workflows for reviewable work." },
    ],
    featuredId: "meat-track",
  },
  {
    id: "marketing",
    index: "03",
    eyebrow: "DISCIPLINE",
    title: "Digital Marketing &",
    accent: "Creative Content",
    lead:
      "Creative work that supports a product after launch: content, brand, and campaigns planned around an audience rather than a trend.",
    capabilities: [
      { name: "Social media management", detail: "Calendars, publishing rhythm, and community tone." },
      { name: "Content strategy", detail: "Audience, message, and channel fit." },
      { name: "Social content design", detail: "Templates and posts that match the brand system." },
      { name: "Branding", detail: "Identity direction, voice, and visual consistency." },
      { name: "Campaign planning", detail: "Concept, channels, timeline, and assets." },
      { name: "SEO fundamentals", detail: "Structure, metadata, and search intent." },
      { name: "Marketing analytics", detail: "Define what to measure before reporting." },
      { name: "Creative campaign concepts", detail: "Idea-first concepts, clearly labelled as concepts." },
    ],
    note:
      "Only verified client work and results are published. Concept work is labelled as concept — no invented clients, reach, or conversion figures.",
  },
];

export const disciplineById = (id: Discipline["id"]) =>
  disciplines.find((d) => d.id === id)!;

