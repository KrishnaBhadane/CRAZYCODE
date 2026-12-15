export default function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-title"
      className="relative isolate overflow-hidden bg-black text-white my-12 py-16 md:py-20 px-6 lg:px-[60px]"
    >
      <div className="mx-auto max-w-[1140px] text-center">
        <h2
          id="final-cta-title"
          className="font-editorial mx-auto max-w-[910px] text-[2.25rem] leading-[1.1] text-white sm:text-[3rem] lg:text-[3.375rem]"
        >
          HAVE AN IDEA? LET&apos;S MAKE IT REAL.
        </h2>
        <p className="mx-auto mt-4 max-w-[600px] text-[18px] md:text-[20px] leading-[32px] text-white/80">
          Tell us what you&apos;re planning. We&apos;ll help turn it into
          something worth putting online.
        </p>
        <div className="mt-8">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-black px-8 py-3 text-base font-medium hover:bg-gray-100 transition-colors"
          >
            Let&apos;s Talk About Your Project →
          </a>
        </div>
      </div>
    </section>
  );
}
