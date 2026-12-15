import Image from "next/image";
import site from "@/data/site";

const focusItems = [
  {
    title: "Understand requirements",
    text: "Clear discovery around your audience, goals, and real business constraints before writing code.",
  },
  {
    title: "Thoughtful UI/UX",
    text: "Clean typography, hierarchy, and interactions that guide visitors naturally.",
  },
  {
    title: "Clean frontend",
    text: "Accessible, responsive interfaces built with modern React, Next.js, and TypeScript.",
  },
  {
    title: "Functional backend",
    text: "Reliable APIs, authentication, and databases for apps that store data and run workflows.",
  },
  {
    title: "Speed & mobile polish",
    text: "Optimised media, lightweight scripts, and responsive testing across screen sizes.",
  },
  {
    title: "Maintainable code",
    text: "Structured codebases and documentation so future updates stay simple.",
  },
];

const techMarquee = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "Supabase",
  "Cloudinary",
  "Vercel",
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="p-0 py-12 bg-white"
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-[60px]">
        <div className="w-full text-center mb-10">
          <h2
            id="about-title"
            className="font-editorial text-[2.5rem] md:text-[3.375rem] leading-[1.15] md:leading-[4rem] mb-6 text-[#232323]"
          >
            Built With Craft &amp; Clarity
          </h2>
          <p className="text-base md:text-[17px] mb-4 text-[#333333] max-w-[740px] mx-auto leading-relaxed">
            KreepyCode is an independent web development studio building modern
            websites and full-stack web applications for businesses, startups,
            and individuals—with direct collaboration and zero agency fluff.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {focusItems.map((item) => (
            <div
              key={item.title}
              className="rounded-[18px] border border-gray-200 bg-[#f8f8f8] p-6"
            >
              <h3 className="font-sans-body text-[18px] font-semibold text-[#232323]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-6 text-[#4a4a4a]">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-[18px] border border-gray-200 bg-[#f8f8f8] px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Image
              src={site.logo}
              alt=""
              width={32}
              height={35}
              className="h-8 w-auto"
            />
            <p className="text-[15px] text-[#232323]">
              <strong className="font-semibold">A little kreepy. A lot of wow.</strong>{" "}
              <span className="text-[#555555]">
                — Friendly studio energy backed by maintainable engineering.
              </span>
            </p>
          </div>
          <a href="#contact" className="btn-fo-secondary !text-sm !py-2 !px-5 shrink-0">
            Talk to Us →
          </a>
        </div>
      </div>

      {/* Full-width Five Online-style stack marquee */}
      <div className="w-full mt-12 overflow-hidden border-y border-gray-100 py-5 bg-[#fafafa]">
        <div className="flex w-max animate-marquee">
          {[...techMarquee, ...techMarquee].map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="mx-6 md:mx-10 flex items-center gap-3 text-[15px] font-medium tracking-wide text-[#555555] whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--color-accent)]"
              />
              <span>{tech}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
