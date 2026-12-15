import Image from "next/image";
import { principles } from "@/data/services";
import site from "@/data/site";

export default function WhyKreepyCode() {
  return (
    <div id="why-kreepycode" className="my-12 relative">
      <div className="flex flex-wrap lg:flex-nowrap">
        {/* Left 5/12 visual studio showcase matching Five Online #section08 */}
        <div className="w-full lg:w-5/12 relative bg-[#121412] min-h-[380px] lg:min-h-[560px] flex flex-col justify-between p-10 md:p-14 text-white overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 35%, rgba(135, 159, 132, 0.5), transparent 55%), linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 44px 44px, 44px 44px",
            }}
          />

          <div className="relative z-10">
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-white/60">
              Why KreepyCode
            </span>
            <h2 className="font-editorial text-[2.25rem] md:text-[3rem] leading-[1.12] text-white mt-3">
              Standards over empty claims.
            </h2>
          </div>

          <div className="relative z-10 my-8 flex items-center gap-5">
            <div className="h-20 w-20 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Image
                src={site.logo}
                alt="KreepyCode ghost mark"
                width={46}
                height={50}
                className="h-11 w-auto"
              />
            </div>
            <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-[360px]">
              No inflated client counts, fake years in business, or vanity
              awards. Just thoughtful work, clear code, and honest delivery.
            </p>
          </div>

          <div className="relative z-10 text-xs tracking-[0.14em] uppercase text-[#c7dec4]">
            {site.tagline}
          </div>
        </div>

        {/* Right 7/12 surface with vertical watermark + accent bars (Five Online #section08 exact style) */}
        <div className="w-full lg:w-7/12 bg-[var(--color-surface)] relative overflow-hidden flex items-center">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-full hidden lg:flex items-center pointer-events-none select-none"
          >
            <span
              className="text-[105px] tracking-[10px] text-[#d8d8d899] font-editorial uppercase rotate-180"
              style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
            >
              PRINCIPLES
            </span>
          </div>

          <div className="p-8 sm:p-12 lg:p-16 relative z-10 w-full lg:!pl-[150px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
              {principles.map((item) => (
                <div key={item.title} className="py-5">
                  <p className="text-[#232323] font-bold text-lg tracking-wide">
                    {item.title}
                  </p>
                  <p className="mt-2 text-[14.5px] leading-6 text-[#444444]">
                    {item.detail}
                  </p>
                  <div className="w-[100px] h-[3px] bg-[var(--color-accent)] mt-5" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
