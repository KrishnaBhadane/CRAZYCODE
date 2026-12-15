"use client";

import { packages, hourlyRate, formatPrice } from "@/data/pricing";

export default function Pricing() {
  function preselectProject(projectType: string) {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("kreepycode:select-project", { detail: projectType })
      );
    }
  }

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="px-6 lg:px-[60px] py-12 bg-white"
    >
      <div className="max-w-[1140px] mx-auto">
        <div className="w-full text-center mb-10">
          <h2
            id="pricing-title"
            className="font-editorial text-[2.5rem] md:text-[3.375rem] leading-[1.15] md:leading-[4rem] text-[#232323] mb-3"
          >
            Starting Investment
          </h2>
          <p className="text-base text-[#333333] max-w-[640px] mx-auto">
            Transparent starting quotes in INR. Final pricing depends on project
            scope, pages, and technical requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {packages.map((plan) => {
            const dark = plan.id === "fullstack";
            return (
              <article
                key={plan.id}
                className={`rounded-[20px] p-7 md:p-9 border flex flex-col ${
                  dark
                    ? "bg-black text-white border-black"
                    : "bg-[#f8f8f8] text-[#232323] border-gray-200"
                }`}
              >
                <span
                  className={`text-xs font-semibold tracking-[0.14em] uppercase ${
                    dark ? "text-[#b6d1b3]" : "text-[#666666]"
                  }`}
                >
                  {plan.badge}
                </span>
                <h3
                  className={`font-editorial text-[34px] leading-tight mt-3 ${
                    dark ? "text-white" : "text-[#232323]"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-6 ${
                    dark ? "text-white/75" : "text-[#4a4a4a]"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="my-6 flex items-baseline gap-2.5">
                  <span
                    className={`text-xs ${
                      dark ? "text-white/60" : "text-[#666666]"
                    }`}
                  >
                    Starting at
                  </span>
                  <strong className="font-editorial text-[46px] font-normal leading-none">
                    {formatPrice(plan.price)}
                  </strong>
                </div>

                <ul
                  className={`space-y-2.5 border-t pt-5 mb-6 ${
                    dark ? "border-white/15" : "border-gray-200"
                  }`}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <span
                        aria-hidden="true"
                        className={dark ? "text-[#b6d1b3]" : "text-[var(--color-accent)]"}
                      >
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <p
                  className={`text-xs leading-5 mb-6 ${
                    dark ? "text-white/60" : "text-[#666666]"
                  }`}
                >
                  {plan.scope}
                </p>

                <div className="mt-auto">
                  <a
                    href="#contact"
                    onClick={() => preselectProject(plan.projectType)}
                    className={
                      dark
                        ? "inline-flex items-center justify-center rounded-full bg-white text-black px-7 py-2.5 text-sm font-medium hover:bg-gray-100 transition-colors w-full"
                        : "btn-fo-primary w-full !text-sm"
                    }
                  >
                    {plan.action} →
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Hourly support bar */}
        <div className="mt-6 rounded-[15px] border border-gray-200 bg-[#f8f8f8] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-editorial text-[26px] text-[#232323]">
              Development Support
            </h3>
            <p className="text-sm text-[#4a4a4a] mt-1">
              Ongoing feature updates, UI fixes, and performance tasks for
              existing builds.
            </p>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <span className="font-editorial text-[34px] text-[#232323]">
              {formatPrice(hourlyRate)}
              <span className="font-sans-body text-sm text-[#666666] ml-1">
                / hour
              </span>
            </span>
            <a
              href="#contact"
              onClick={() => preselectProject("Development support")}
              className="btn-fo-secondary !text-sm !py-2 !px-5"
            >
              Book Support →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
