// Verified against the live KreepyCode website (kreepycode.vercel.app) and commit 50d86e2.
// Final pricing always depends on agreed project scope and requirements.
export const packages = [
  {
    id: "frontend",
    name: "Frontend Website",
    price: 8000,
    badge: "Presentation & Business Sites",
    description:
      "A fast, responsive website built for businesses, portfolios, and founders who want a sharp online presence.",
    features: [
      "Up to 3 core custom-designed pages",
      "Responsive layout across desktop, tablet & mobile",
      "Refined interactions & technical on-page SEO setup",
      "2 structured rounds of design refinements",
      "Complete source code & deployment guidance",
    ],
    scope:
      "Ideal for presentation and business websites. User accounts, databases, and custom backend logic are scoped separately.",
    action: "Start a Frontend Project",
    projectType: "Business website",
  },
  {
    id: "fullstack",
    name: "Full-Stack Website",
    price: 16000,
    badge: "Web Apps & Custom Workflows",
    description:
      "A focused full-stack web application combining custom UI with authentication, database, and backend logic.",
    features: [
      "Up to 3 core application screens",
      "User sign-in, accounts & session security",
      "Structured database & core application workflow",
      "Clean admin or management view",
      "Complete source code & deployment guidance",
    ],
    scope:
      "Built for clearly scoped MVPs and focused apps. Payment gateways, multi-role permissions, or large integrations are quoted by scope.",
    action: "Discuss a Full-Stack Build",
    projectType: "Full-stack web application",
  },
] as const;

export const hourlyRate = 750;
export const formatPrice = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
