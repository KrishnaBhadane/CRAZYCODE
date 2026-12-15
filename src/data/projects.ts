export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
}

export const projects: ProjectItem[] = [
  {
    id: "portfolio",
    name: "Krushna Bhadane — Portfolio",
    category: "Personal Portfolio",
    summary:
      "Editorial developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion—featuring kinetic typography, lighting effects, responsive project showcases, and an interactive contact experience.",
    highlights: [
      "Custom React 19 + Vite frontend with Framer Motion transitions",
      "Editorial layout pairing responsive grid geometry with smooth scroll fades",
      "Optimised AVIF/WebP project assets and clean contact workflow",
    ],
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Lucide"],
    image: "/images/projects/portfolio.jpg",
    imageAlt: "Minimal magazine editorial cover for Krushna Bhadane personal portfolio",
    liveUrl: "https://krushnabhadane.vercel.app/",
    githubUrl: "https://github.com/KrishnaBhadane/Portfolio",
  },
  {
    id: "kreepycode",
    name: "KreepyCode",
    category: "Web Design & Development Studio",
    summary:
      "Independent web development studio website built with Next.js App Router, React, TypeScript, and Tailwind CSS—combining editorial typography, clean conversion flows, and KreepyCode's signature spirit.",
    highlights: [
      "Next.js App Router, React 19, TypeScript, and Tailwind CSS architecture",
      "Interactive project goal selector, process stages, and validated enquiry brief",
      "Technical SEO setup with canonical metadata, Open Graph, and JSON-LD",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    image: "/images/projects/kreepycode.jpg",
    imageAlt: "Minimal magazine editorial cover for KreepyCode studio website",
    liveUrl: "https://kreepycode.vercel.app/",
    githubUrl: "https://github.com/KrishnaBhadane/CRAZYCODE",
  },
  {
    id: "campuswap",
    name: "CampusSwap",
    category: "Full-Stack Academic Marketplace",
    summary:
      "A campus-isolated marketplace enabling verified college students to buy, sell, and exchange textbooks, calculators, study notes, and hostel essentials with Email OTP verification and direct WhatsApp handovers.",
    highlights: [
      "Multi-campus isolation with JWT HttpOnly sessions & Argon2 hashing",
      "College ID moderation, peer reporting & admin dashboard",
      "Cloudinary image pipeline with Sharp WebP optimisation",
    ],
    technologies: ["JavaScript", "Node.js", "Express", "MongoDB", "Cloudinary", "Argon2 / JWT"],
    image: "/images/projects/campuswap.jpg",
    imageAlt: "Minimal magazine editorial cover for CampusSwap academic marketplace",
    liveUrl: "https://campuswap-pi.vercel.app/index.html",
    githubUrl: "https://github.com/KrishnaBhadane/Campuswap",
  },
];
