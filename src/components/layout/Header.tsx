"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import site from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (mq.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="px-0 relative z-[9999]">
        {/* Desktop Header — exact Five Online full-width layout */}
        <section className="hidden lg:block p-0 fixed top-0 left-0 w-full z-[9999] bg-white border-b border-gray-100">
          <div className="w-full">
            <nav className="flex items-center w-full px-6 py-3 relative">
              <div className="w-full flex justify-between items-center">
                <a
                  href="#hero"
                  className="mr-4 py-1 flex items-center gap-2.5 text-black"
                  aria-label="KreepyCode home"
                >
                  <Image
                    src={site.logo}
                    alt=""
                    width={30}
                    height={33}
                    className="h-[32px] w-auto"
                    priority
                  />
                  <span className="text-[22px] font-bold tracking-[-0.04em] lowercase">
                    kreepycode<span className="text-[var(--color-ember)]">.</span>
                  </span>
                </a>

                <div className="flex-grow flex items-center justify-center gap-8">
                  {site.nav.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-2 text-[17px] capitalize transition-colors whitespace-nowrap text-black hover:text-[var(--color-accent)]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="btn-fo-primary whitespace-nowrap"
                >
                  Start a Project
                </a>
              </div>
            </nav>
          </div>
        </section>

        {/* Mobile Header — exact Five Online mobile header + slide-over drawer */}
        <section className="lg:hidden block fixed top-0 left-0 w-full z-[9999] bg-white border-b border-gray-100">
          <div className="w-full px-4 py-3">
            <div className="flex flex-row items-center justify-between">
              <a
                href="#hero"
                className="flex items-center gap-2 text-black"
                aria-label="KreepyCode home"
                onClick={() => setOpen(false)}
              >
                <Image
                  src={site.logo}
                  alt=""
                  width={26}
                  height={29}
                  className="h-[28px] w-auto"
                  priority
                />
                <span className="text-[19px] font-bold tracking-[-0.04em] lowercase">
                  kreepycode<span className="text-[var(--color-ember)]">.</span>
                </span>
              </a>

              <button
                type="button"
                aria-expanded={open}
                aria-controls="mobile-drawer"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
                className="cursor-pointer flex flex-col justify-center items-end gap-1.5 p-2"
              >
                <span className="block w-6 h-[2px] bg-black" />
                <span className="block w-6 h-[2px] bg-black" />
                <span className="block w-4 h-[2px] bg-black" />
              </button>
            </div>
          </div>

          {open && (
            <div
              id="mobile-drawer"
              className="fixed top-0 right-0 h-full w-full max-w-[380px] bg-[#f7f9f6] z-[10000] overflow-y-auto shadow-2xl border-l border-gray-200 transition-all duration-300"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
                <span className="text-xs font-semibold tracking-widest uppercase text-[#666666]">
                  {site.tagline}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="w-[35px] h-[35px] rounded-full bg-[#e5e5e5] shadow-sm flex items-center justify-center text-black font-bold"
                >
                  ✕
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="divide-y divide-gray-200">
                {site.nav.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-5 text-[16px] text-black hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="p-5">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn-fo-primary w-full justify-center"
                >
                  Start a Project
                </a>
              </div>
            </div>
          )}
        </section>
      </header>
    </>
  );
}
