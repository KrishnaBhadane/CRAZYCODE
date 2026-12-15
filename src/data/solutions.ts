export interface BuildOption {
  id: string;
  label: string;
  headline: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
  projectType: string;
}

export const buildOptions: BuildOption[] = [
  {
    id: "new-website",
    label: "Need a new website?",
    headline: "Launch a site built to earn trust from the first visit.",
    description:
      "Starting from scratch shouldn't mean settling for a generic template. We plan the structure, design a custom interface, and build a fast, responsive website tailored to how your visitors decide and reach out.",
    deliverables: [
      "Custom UI/UX layout & responsive build",
      "Clean on-page SEO & semantic markup",
      "Direct enquiry capture & fast deployment",
    ],
    ctaLabel: "Start a New Website",
    projectType: "Business website",
  },
  {
    id: "redesign",
    label: "Want to redesign your existing website?",
    headline: "Modernise the look, layout, and mobile experience without losing clarity.",
    description:
      "When an older website feels dated, hard to navigate on phones, or disconnected from your brand today, we rework the hierarchy, typography, and frontend architecture so your presence matches the quality of your work.",
    deliverables: [
      "Full visual & UX audit of your current site",
      "Refreshed interface & mobile-first layout",
      "URL preservation & clean technical foundations",
    ],
    ctaLabel: "Plan a Website Redesign",
    projectType: "Website redesign",
  },
  {
    id: "web-app",
    label: "Need a web application?",
    headline: "Full-stack software engineered around your actual workflow.",
    description:
      "When a brochure site isn't enough, we build custom web applications—complete with authentication, structured databases, dashboards, and clean APIs that handle real user workflows cleanly.",
    deliverables: [
      "Frontend interface + backend API & database",
      "Role-based auth, validation & admin tools",
      "Maintainable TypeScript/Node architecture",
    ],
    ctaLabel: "Scope a Web Application",
    projectType: "Full-stack web application",
  },
  {
    id: "performance",
    label: "Want better performance?",
    headline: "Cut page bloat, fix layout shifts, and tighten technical SEO.",
    description:
      "Slow loads and awkward mobile behaviour quietly cost enquiries. We profile bottlenecks, optimise images and JavaScript bundles, and refine Core Web Vitals and crawlability so your site stays sharp.",
    deliverables: [
      "Asset & bundle optimisation",
      "Layout shift, accessibility & speed fixes",
      "Metadata, schema & crawlability setup",
    ],
    ctaLabel: "Improve Site Performance",
    projectType: "Performance & SEO optimisation",
  },
  {
    id: "idea-to-life",
    label: "Need help bringing your idea to life?",
    headline: "Turn a rough concept into a clear, launch-ready product.",
    description:
      "You don't need finished Figma files or a technical spec to start. Share your idea and goals—we help shape the scope, design the interface, and ship a focused, workable build you can put in front of real users.",
    deliverables: [
      "Scope definition & practical MVP planning",
      "Interactive interface design & build",
      "Full source code & deployment handoff",
    ],
    ctaLabel: "Discuss Your Idea",
    projectType: "Custom web application",
  },
];
