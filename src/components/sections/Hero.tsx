import Image from "next/image";
import site from "@/data/site";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate h-auto md:min-h-[calc(100vh-78px)] flex items-center mb-12 py-14 md:py-12 px-[24px] md:px-[50px] overflow-hidden bg-white"
    >
      {/* Subtle Five Online-style faint bottom-right architectural watermark with KreepyCode ghost mark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-4%] bottom-[-6%] w-[420px] md:w-[620px] -z-10 opacity-[0.065] select-none"
      >
        <svg viewBox="0 0 600 460" fill="none" className="w-full h-auto">
          <circle cx="330" cy="230" r="195" stroke="#232323" strokeWidth="1.2" strokeDasharray="4 6" />
          <circle cx="330" cy="230" r="140" stroke="#232323" strokeWidth="1" />
          <path d="M40 380 H560 M90 410 H540" stroke="#232323" strokeWidth="1" />
          <path
            d="M396 146c-6-25-26-46-17-66 5-13 22-17 33-7 16 16 2 37-8 53 14-22 30-38 45-28 22 14 6 40-17 43-14 2-24-1-36 5Z"
            stroke="#232323"
            strokeWidth="2.5"
          />
          <path
            d="M231 223c-8-63 41-106 103-104 65 2 109 48 105 115l-3 39c29-24 48-11 45 7-3 28-34 46-62 39-29 56-69 80-122 67-22-5-39-13-62 6-17 14-19 9-20-6-2-29 24-57 27-79l2-16c-30-1-54-14-57-34-5-33 22-38 44-13Z"
            stroke="#232323"
            strokeWidth="2.5"
          />
          <path
            d="m307 192-32 31 31 30m54-61 32 31-31 30"
            stroke="#232323"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="relative z-10 w-full">
        <div className="flex flex-wrap">
          <div className="w-full lg:w-3/4">
            <div className="text-left">
              <div className="inline-flex items-center gap-2.5 mb-4 text-xs tracking-[0.18em] uppercase text-[#666666] font-medium">
                <Image
                  src={site.logo}
                  alt=""
                  width={20}
                  height={22}
                  className="h-5 w-auto"
                />
                <span>{site.tagline}</span>
              </div>

              {/* Giant editorial display mark matching Five Online's "Namaste." scale */}
              <p
                aria-hidden="true"
                className="font-editorial text-[4rem] sm:text-[7rem] md:text-[9.5rem] lg:text-[11.5rem] leading-none mb-7 text-[#232323] tracking-[-0.025em]"
              >
                KreepyCode.
              </p>

              {/* Main H1 matching Five Online's secondary display scale */}
              <h1
                id="hero-title"
                className="font-sans-body mb-4 text-2xl md:text-4xl lg:text-[40px] font-normal leading-[1.35] text-[#232323] max-w-[820px]"
              >
                WE BUILD DIGITAL EXPERIENCES THAT MOVE BUSINESSES FORWARD.
              </h1>

              <p className="max-w-[600px] text-[17px] font-normal text-[#333333] leading-[1.65] mb-0">
                From modern business websites to powerful full-stack
                applications, we turn ideas into digital products that look
                great, work smoothly and help businesses grow.
              </p>
            </div>

            <div className="flex gap-2.5 flex-wrap mt-6">
              <a
                href="#contact"
                className="btn-fo-primary min-w-[200px]"
              >
                Start a Project
              </a>
              <a
                href="#projects"
                className="btn-fo-secondary min-w-[200px]"
              >
                Explore Our Work →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
