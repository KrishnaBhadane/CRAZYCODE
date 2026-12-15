"use client";

import { useEffect, useRef, useState } from "react";
import { buildOptions } from "@/data/solutions";

export default function BuildSelector() {
  const [activeId, setActiveId] = useState(buildOptions[0].id);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const active =
    buildOptions.find((item) => item.id === activeId) ?? buildOptions[0];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function handleSelectProjectType(projectType: string) {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("kreepycode:select-project", { detail: projectType })
      );
    }
  }

  return (
    <section
      aria-labelledby="build-selector-title"
      className="p-0 mt-12 mb-12 bg-[#f3f3f3]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left 50% column — exact Five Online selector layout */}
        <div className="w-[85%] md:w-[75%] mx-auto py-12 flex flex-col justify-center">
          <div className="mb-8">
            <h2
              id="build-selector-title"
              className="font-editorial text-[2.5rem] md:text-[3rem] leading-[3rem] md:leading-[4rem] text-[#232323]"
            >
              What are you looking to build?
            </h2>
          </div>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="listbox"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="w-full relative py-5 pl-5 pr-12 bg-white border-b border-[#888] text-lg cursor-pointer flex justify-between items-center text-left transition-colors hover:bg-gray-50"
            >
              <span className="text-[#333333] font-medium">{active.label}</span>
              <span
                aria-hidden="true"
                className={`absolute right-4 top-1/2 -translate-y-1/2 text-black/80 pointer-events-none transition-transform duration-300 ${
                  menuOpen ? "rotate-180" : ""
                }`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 19 19"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4.63647 6.95477L9.27299 11.5913L13.9095 6.95477"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            {menuOpen && (
              <div
                role="listbox"
                aria-label="Project options"
                className="absolute z-50 left-0 right-0 top-full mt-1 bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-100 animate-[fadeIn_0.2s_ease-out]"
              >
                <div className="py-2 max-h-[360px] overflow-y-auto">
                  {buildOptions.map((opt) => {
                    const selected = opt.id === active.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setActiveId(opt.id);
                          setMenuOpen(false);
                        }}
                        className={`w-full text-left px-6 py-4 cursor-pointer transition-colors text-base ${
                          selected
                            ? "bg-black text-white font-semibold"
                            : "text-gray-700 hover:bg-black/5"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Direct quick pills for fast switching */}
          <div className="mt-5 flex flex-wrap gap-2">
            {buildOptions.map((opt) => {
              const selected = opt.id === active.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setActiveId(opt.id);
                    setMenuOpen(false);
                  }}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                    selected
                      ? "bg-black text-white border-black"
                      : "bg-white/80 text-[#333333] border-black/15 hover:border-black/40"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 50% column — exact Five Online frosted card container */}
        <div
          className="bg-[#161917] relative transition-all duration-500 ease-in-out px-4 md:px-12 py-20 md:py-24 block md:flex justify-center items-center overflow-hidden"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, rgba(135, 159, 132, 0.35), transparent 55%), radial-gradient(circle at 80% 75%, rgba(217, 59, 40, 0.18), transparent 50%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />

          <div className="relative z-10 bg-white/85 backdrop-blur-[20px] p-6 md:p-10 rounded-[25px] w-full md:w-4/5 shadow-xl">
            <h3 className="font-editorial mb-4 text-[28px] leading-snug text-[#232323]">
              {active.label}
            </h3>
            <p className="mb-4 text-[15px] leading-relaxed text-[#232323] font-medium">
              {active.headline}
            </p>
            <p className="mb-5 text-sm leading-6 text-[#333333]">
              {active.description}
            </p>
            <div className="flex gap-2 flex-wrap">
              <a
                href="#contact"
                onClick={() => handleSelectProjectType(active.projectType)}
                className="btn-fo-primary !text-sm !py-2 !px-6"
              >
                {active.ctaLabel} →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
