import { services } from "@/data/services";

const cardAccents = [
  "radial-gradient(circle at 80% 20%, rgba(135, 159, 132, 0.34), transparent 55%), linear-gradient(155deg, #1b1f1c 0%, #0d0e0d 100%)",
  "radial-gradient(circle at 20% 20%, rgba(217, 59, 40, 0.24), transparent 55%), linear-gradient(155deg, #1c1a19 0%, #0d0d0d 100%)",
  "radial-gradient(circle at 75% 25%, rgba(135, 159, 132, 0.28), transparent 50%), linear-gradient(155deg, #161b19 0%, #0a0b0a 100%)",
  "radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.12), transparent 55%), linear-gradient(155deg, #1e1e1e 0%, #0c0c0c 100%)",
  "radial-gradient(circle at 80% 30%, rgba(217, 59, 40, 0.22), transparent 50%), linear-gradient(155deg, #191717 0%, #0b0b0b 100%)",
  "radial-gradient(circle at 25% 25%, rgba(135, 159, 132, 0.32), transparent 52%), linear-gradient(155deg, #151a16 0%, #0b0c0b 100%)",
  "radial-gradient(circle at 70% 20%, rgba(255, 255, 255, 0.12), transparent 50%), linear-gradient(155deg, #1a1d1f 0%, #0b0c0d 100%)",
  "radial-gradient(circle at 25% 25%, rgba(135, 159, 132, 0.26), transparent 55%), linear-gradient(155deg, #181a18 0%, #090a09 100%)",
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="px-6 lg:px-[60px] py-12 bg-white"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="w-full text-center mb-10">
          <h2
            id="services-title"
            className="font-editorial text-[2.5rem] md:text-[3.375rem] leading-[1.15] md:leading-[4rem] text-[#232323] mb-4"
          >
            Core Capabilities
          </h2>
          <p className="text-base text-[#333333] max-w-[640px] mx-auto">
            From UI/UX and responsive frontends to full-stack applications and
            performance tuning—every service focuses on solving a clear problem.
          </p>
        </div>

        {/* Five Online-inspired rounded-[1.5rem] dark gradient editorial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7">
          {services.map((service, idx) => {
            const spanClass = idx < 6 ? "lg:col-span-2" : "lg:col-span-3";
            return (
              <a
                key={service.title}
                href="#contact"
                className={`group block relative rounded-[1.5rem] overflow-hidden ${spanClass} ${
                  idx < 6 ? "min-h-[380px] md:min-h-[420px]" : "min-h-[320px] md:min-h-[350px]"
                }`}
                style={{ background: cardAccents[idx % cardAccents.length] }}
              >
                {/* Subtle geometric linework */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20 transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                />

                {/* Five Online exact bottom gradient scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[1.5rem]"
                  style={{
                    background:
                      "linear-gradient(to bottom, #00000000 18%, #000000 100%)",
                  }}
                />

                <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.16em] text-white/60">
                      {service.number}
                    </span>
                    <span className="text-xs text-white/70 border border-white/20 rounded-full px-3 py-1">
                      Learn more →
                    </span>
                  </div>

                  <div className="text-left mt-12">
                    <h3 className="font-editorial text-2xl md:text-[26px] text-white mb-3">
                      {service.title}
                    </h3>
                    <p className="text-[14.5px] text-white/80 leading-6 mb-3">
                      {service.problem}
                    </p>
                    <p className="text-[13.5px] text-[#cde0cb] leading-5 border-t border-white/15 pt-3">
                      {service.outcome}
                    </p>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
