"use client";

import { useState } from "react";
import Image from "next/image";
import { projects } from "@/data/projects";

export default function Projects() {
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const selected = projects.find((p) => p.id === selectedId) ?? projects[0];

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="py-12 relative bg-white"
    >
      {/* Five Online exact header container */}
      <div className="max-w-[1320px] mx-auto mb-10 px-6 lg:px-[60px]">
        <div className="w-full text-center">
          <h2
            id="projects-title"
            className="font-editorial text-[2.5rem] md:text-[3.375rem] leading-[1.15] md:leading-[4rem] text-[#232323] mb-4"
          >
            Our Work
          </h2>
          <p className="text-base text-[#333333] max-w-[640px] mx-auto">
            Three focused builds across personal identity, studio engineering,
            and full-stack web applications—each live in production.
          </p>
        </div>
      </div>

      {/* 3-column minimal magazine showcase inside Five Online 1320px container */}
      <div className="max-w-[1320px] mx-auto px-6 lg:px-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {projects.map((project) => {
            const isSelected = project.id === selected.id;
            return (
              <div key={project.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  aria-pressed={isSelected}
                  className={`group relative overflow-hidden rounded-[1.25rem] border transition-all duration-300 text-left ${
                    isSelected
                      ? "border-black shadow-lg"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#f4f3ef]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={900}
                      height={1200}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                <div className="mt-4 flex items-center justify-between gap-3 px-1">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666]">
                      {project.category}
                    </p>
                    <h3 className="font-editorial text-[24px] leading-snug text-[#232323] mt-0.5">
                      {project.name}
                    </h3>
                  </div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center justify-center rounded-full border border-black px-4 py-1.5 text-xs font-medium text-black hover:bg-black hover:text-white transition-colors"
                  >
                    Visit ↗
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Case Study Detail Panel */}
        <div className="mt-10 rounded-[20px] border border-gray-200 bg-[#f8f8f8] p-6 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-accent)]">
                {selected.category}
              </span>

              <h3 className="font-editorial text-[30px] md:text-[36px] leading-tight text-[#232323] mt-2">
                {selected.name}
              </h3>

              <p className="mt-3 text-[15.5px] leading-relaxed text-[#333333]">
                {selected.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {selected.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-[#232323]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fo-primary !text-sm !py-2 !px-6"
                >
                  Live Website ↗
                </a>
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fo-secondary !text-sm !py-2 !px-6"
                >
                  GitHub Repository ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-[16px] border border-gray-200 p-6">
              <h4 className="font-sans-body text-sm font-semibold uppercase tracking-wider text-[#666666]">
                Key Engineering Highlights
              </h4>
              <ul className="mt-4 space-y-3">
                {selected.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14.5px] leading-6 text-[#232323]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
