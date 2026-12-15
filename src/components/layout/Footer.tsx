"use client";

import { useState } from "react";
import Image from "next/image";
import site from "@/data/site";
import { emailLink, whatsappLink } from "@/lib/contact";

const footerLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [quickOpen, setQuickOpen] = useState(false);

  return (
    <>
      <footer className="bg-white pt-10">
        <div className="mx-auto w-full max-w-[1200px] pb-10 px-4">
          <div className="flex flex-col items-center text-center mb-6">
            <a
              href="#hero"
              className="inline-flex items-center gap-2 text-black"
              aria-label="KreepyCode — back to top"
            >
              <Image
                src={site.logo}
                alt=""
                width={26}
                height={28}
                className="h-7 w-auto"
              />
              <span className="text-[20px] font-bold tracking-[-0.04em] lowercase">
                kreepycode<span className="text-[var(--color-ember)]">.</span>
              </span>
            </a>
            <p className="mt-2 text-xs font-medium tracking-[0.16em] uppercase text-[#666666]">
              {site.tagline}
            </p>
          </div>

          {/* Desktop Five Online inline dot-separated link bar */}
          <div className="hidden md:flex flex-wrap justify-center items-center gap-y-3">
            {footerLinks.map((item, idx) => (
              <span key={item.href} className="flex items-center">
                <a
                  href={item.href}
                  className="text-[#333333] hover:text-black transition-colors whitespace-nowrap px-3 text-[14px] leading-[21px]"
                >
                  {item.label}
                </a>
                {idx < footerLinks.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0 bg-[var(--color-accent)]"
                  />
                )}
              </span>
            ))}
          </div>

          {/* Mobile Five Online Quick Links accordion */}
          <div className="md:hidden px-2">
            <div className="border border-[#d7d7d7] rounded-md overflow-hidden bg-white">
              <button
                type="button"
                aria-expanded={quickOpen}
                onClick={() => setQuickOpen((v) => !v)}
                className="w-full flex justify-between items-center px-4 py-3 bg-white cursor-pointer text-sm font-medium text-[#232323]"
              >
                <span>Quick Links</span>
                <span aria-hidden="true">{quickOpen ? "−" : "+"}</span>
              </button>
              {quickOpen && (
                <div className="border-t border-[#d7d7d7] px-4 py-3 grid grid-cols-2 gap-2.5 text-sm">
                  {footerLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="text-[#333333] py-1"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="my-5 border-t border-[#d7d7d7]" />

          <p className="text-center text-sm text-[#333333] px-4">
            Copyright &copy; {new Date().getFullYear()} All Rights Reserved by{" "}
            {site.name} ·{" "}
            <a
              href={emailLink()}
              className="underline underline-offset-2 hover:text-black"
            >
              {site.contact.email}
            </a>
          </p>
        </div>
      </footer>

      {/* Five Online full-width black social bottom bar */}
      <div className="bg-black w-full">
        <div className="mx-auto w-full max-w-[1200px] py-3 px-4">
          <div className="flex justify-center items-center gap-6 text-white text-sm">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white transition-colors"
              >
                {social.label}
              </a>
            ))}
            <a
              href={emailLink()}
              className="text-white/85 hover:text-white transition-colors"
            >
              Email
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/85 hover:text-white transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp action matching Five Online */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-11 h-11 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 hover:shadow-xl transition-all"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 11.5a8 8 0 0 1-12 7L3 20l1.5-5A8 8 0 1 1 20 11.5Z" />
          <path d="M8.5 8.5c1.5 3 4 5.5 7 6l1.5-1.5-2-.8-.8.8c-1.3-.6-2.4-1.7-3-3l.8-.8-.8-2Z" />
        </svg>
      </a>
    </>
  );
}
