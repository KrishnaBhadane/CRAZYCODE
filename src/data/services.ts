export interface ServiceItem {
  number: string;
  title: string;
  problem: string;
  outcome: string;
}

export const services: ServiceItem[] = [
  {
    number: "01",
    title: "Website Design & UI/UX",
    problem: "Visitors leave when pages feel cluttered, confusing, or indistinguishable from templates.",
    outcome: "Clear information hierarchy, bespoke page layouts, and thoughtful interaction design tailored to your audience.",
  },
  {
    number: "02",
    title: "Frontend Development",
    problem: "Good designs break down when implemented with rigid markup, laggy motion, or fragile layouts.",
    outcome: "Responsive, accessible React and Next.js builds with crisp typography, controlled motion, and cross-device fidelity.",
  },
  {
    number: "03",
    title: "Full-Stack Web Development",
    problem: "Growing ideas need accounts, saved data, and workflows that static pages cannot handle.",
    outcome: "End-to-end applications pairing clean interfaces with REST APIs, authentication, databases, and admin controls.",
  },
  {
    number: "04",
    title: "Business Websites",
    problem: "Businesses struggle to communicate credibility and guide visitors toward getting in touch.",
    outcome: "Structured multi-section or multi-page websites built to present your offer clearly and convert enquiries.",
  },
  {
    number: "05",
    title: "Website Redesign",
    problem: "Outdated sites, awkward mobile screens, and inconsistent visuals undermine first impressions.",
    outcome: "A cohesive visual and structural overhaul that preserves what works while bringing speed and clarity up to date.",
  },
  {
    number: "06",
    title: "Performance Optimisation",
    problem: "Heavy assets, unoptimised scripts, and layout shifts slow down loading and frustrate mobile users.",
    outcome: "Lean bundles, optimised imagery, lazy-loaded media, and responsive rendering tuned for real-world connections.",
  },
  {
    number: "07",
    title: "SEO Foundations",
    problem: "Clean sites miss organic discovery without proper semantic structure, metadata, and indexable pages.",
    outcome: "Semantic HTML, canonical URLs, Open Graph previews, sitemap/robots configuration, and structured JSON-LD data.",
  },
  {
    number: "08",
    title: "Custom Web Applications",
    problem: "Off-the-shelf tools force compromises when your platform or internal workflow has specific rules.",
    outcome: "Purpose-built web platforms—from marketplaces and portals to dashboards—with full source-code ownership.",
  },
];

export interface PrincipleItem {
  number: string;
  title: string;
  detail: string;
}

export const principles: PrincipleItem[] = [
  {
    number: "01",
    title: "Design with purpose.",
    detail: "Every headline, spacing choice, and call to action serves clarity—never visual noise for its own sake.",
  },
  {
    number: "02",
    title: "Responsive on every device.",
    detail: "Layouts, typography, and navigation are built to feel intentional across desktop, laptop, tablet, and mobile.",
  },
  {
    number: "03",
    title: "Performance matters.",
    detail: "Fast loads, optimised assets, and restrained motion keep the experience crisp on real networks and devices.",
  },
  {
    number: "04",
    title: "Clean and maintainable code.",
    detail: "Structured TypeScript, modular components, and clear documentation so your project stays easy to extend.",
  },
  {
    number: "05",
    title: "Transparent communication.",
    detail: "Clear scope, honest pricing, realistic milestones, and direct collaboration from initial brief to launch.",
  },
  {
    number: "06",
    title: "Client-focused development.",
    detail: "Built around what your users and business actually need—not bloated agency layers or unnecessary complexity.",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  details: string;
  output: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    summary: "Understand the idea and requirements.",
    details:
      "We discuss your goals, target audience, references, constraints, and what success looks like so we solve the right problem before writing code.",
    output: "Defined goals, core user needs & project brief",
  },
  {
    step: "02",
    title: "Planning",
    summary: "Define structure, functionality and visual direction.",
    details:
      "We map out pages, user flows, technical architecture, content structure, and a clear scope with honest pricing and milestones.",
    output: "Sitemap, feature scope & technical architecture",
  },
  {
    step: "03",
    title: "Design",
    summary: "Create the user experience and interface.",
    details:
      "We shape typography, layout proportions, responsive breakpoints, and interactive states so every screen feels intentional and easy to navigate.",
    output: "Visual direction, UI hierarchy & component system",
  },
  {
    step: "04",
    title: "Development",
    summary: "Build the actual website or application.",
    details:
      "We write clean frontend and backend code, wire APIs and databases where required, and integrate refined motion that supports usability.",
    output: "Working application with clean source code",
  },
  {
    step: "05",
    title: "Testing",
    summary: "Check responsiveness, functionality and performance.",
    details:
      "We test across desktop and mobile viewports, validate forms and links, verify SEO tags, and catch layout shifts or console errors early.",
    output: "Cross-device QA, accessibility & speed checks",
  },
  {
    step: "06",
    title: "Launch",
    summary: "Deploy and deliver the completed project.",
    details:
      "We deploy to production, guide domain and hosting configuration, hand over full source code, and remain available for ongoing updates.",
    output: "Live production launch & full code handoff",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "How do I start a project?",
    answer:
      "Send a short brief through the contact form below, by email, or via WhatsApp with what you want to build, any reference links, and your rough timeline. We review your note directly and reply with clear next steps, scope, and an estimate.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "Starter Frontend websites begin at ₹8,000, focused Full-Stack applications begin at ₹16,000, and ongoing development support is ₹750/hour. Final pricing depends on page count, features, integrations, and project scope, agreed transparently before work starts.",
  },
  {
    question: "Do you build responsive websites?",
    answer:
      "Yes. Every website and application is built mobile-first and tested across phones, tablets, laptops, and large desktop monitors, with accessible navigation and reduced-motion support.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. Whether your current site feels outdated, struggles on mobile, or needs cleaner structure and speed improvements, we can redesign and rebuild the experience while keeping your essential content intact.",
  },
  {
    question: "Do you develop full-stack applications?",
    answer:
      "Yes. Beyond presentation websites, we build full-stack web apps with user authentication, databases, admin dashboards, API integrations, and custom workflows using Next.js, React, Node.js, Express, MongoDB, or SQL.",
  },
  {
    question: "Will I receive the source code?",
    answer:
      "Yes. Once the agreed milestones are completed, you receive full ownership of the repository and source code along with guidance for deployment and environment setup.",
  },
  {
    question: "Do you provide maintenance and support?",
    answer:
      "Yes. After launch, we can help with new features, design updates, bug fixes, performance tuning, or API work on an hourly basis (₹750/hour) or scoped task basis.",
  },
];
