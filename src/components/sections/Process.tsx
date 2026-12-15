"use client";

import { useState } from "react";
import { processSteps } from "@/data/services";

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = processSteps[activeIndex];

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="px-6 lg:px-[60px] py-12 bg-[#f8f8f8]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="w-full text-center mb-10">
          <h2
            id="process-title"
            className="font-editorial text-[2.5rem] md:text-[3.375rem] leading-[1.15] md:leading-[4rem] text-[#232323] mb-3"
          >
            Our Development Process
          </h2>
          <p className="text-base text-[#333333] max-w-[620px] mx-auto">
            Six clear stages from initial discovery to production launch—built
            for transparency and predictable progress.
          </p>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3"
          role="tablist"
          aria-label="Development process steps"
        >
          {processSteps.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="process-detail-panel"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-[15px] border p-5 text-left transition-all ${
                  active
                    ? "bg-black text-white border-black shadow-lg"
                    : "bg-white text-[#232323] border-gray-200 hover:border-gray-400"
                }`}
              >
                <span
                  className={`block text-xs font-bold tracking-widest ${
                    active ? "text-[#b6d1b3]" : "text-[#777777]"
                  }`}
                >
                  {item.step}
                </span>
                <h3
                  className={`font-editorial text-[24px] mt-4 ${
                    active ? "text-white" : "text-[#232323]"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-[13.5px] leading-5 ${
                    active ? "text-white/80" : "text-[#4a4a4a]"
                  }`}
                >
                  {item.summary}
                </p>
              </button>
            );
          })}
        </div>

        <div
          id="process-detail-panel"
          role="tabpanel"
          className="mt-5 rounded-[15px] border border-gray-200 bg-white p-6 md:p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-accent)]">
                {current.step} — {current.title}
              </span>
              <p className="mt-2 text-base leading-relaxed text-[#232323]">
                {current.details}
              </p>
            </div>
            <div className="md:col-span-4 border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-6">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#666666]">
                Stage Output
              </span>
              <p className="font-editorial text-[22px] text-[#232323] mt-1">
                {current.output}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
