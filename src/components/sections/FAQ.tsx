"use client";

import { useState } from "react";
import { faqs } from "@/data/services";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="px-6 py-12 lg:px-[60px] bg-white"
    >
      {/* Five Online exact #faqpage container & proportions */}
      <div className="mx-auto max-w-[1140px]">
        <div className="flex flex-wrap">
          <div className="mb-8 w-full pr-0 text-left lg:mb-0 lg:w-5/12 lg:pr-12">
            <div>
              <h2
                id="faq-title"
                className="font-editorial mb-3 text-[2.5rem] md:text-[3rem] leading-tight text-[#232323]"
              >
                The Answer Stack
              </h2>
              <p className="text-base text-[#333333] leading-relaxed">
                Straight answers. No marketing fluff. If you don&apos;t find
                what you need here, send us your brief directly.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-7/12">
            <div>
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={faq.question} className="border-b border-gray-200">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between px-0 py-5 text-left text-[18px]"
                    >
                      <span className="flex-1 pr-4 text-[#232323] font-medium">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-white text-base leading-none"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      id={`faq-answer-${idx}`}
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? "max-h-[400px] pb-5 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="text-[15px] leading-relaxed text-[#444444] pr-8">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
