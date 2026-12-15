export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  shortTagline: string;
  description: string;
  logo: string;
  nav: NavLink[];
  socials: { label: string; href: string }[];
  contact: { email: string; phone: string; location: string };
}

const site: SiteConfig = {
  name: "KreepyCode",
  tagline: "A LITTLE KREEPY. A LOT OF WOW.",
  shortTagline: "Independent Web Development Studio",
  description:
    "KreepyCode is an independent web development studio building modern websites, thoughtful interfaces, and full-stack web applications for businesses, startups, and individuals.",
  logo: "/images/ghost.svg",
  nav: [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#projects" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
  contact: {
    email: "krishnabhadane0@gmail.com",
    phone: "+917721809430",
    location: "Maharashtra, India · Working Worldwide",
  },
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/krushna-bhadane-015963386/",
    },
    {
      label: "GitHub",
      href: "https://github.com/KrishnaBhadane",
    },
  ],
};

export default site;
