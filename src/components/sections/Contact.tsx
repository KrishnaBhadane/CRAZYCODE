import Image from "next/image";
import ContactForm from "@/components/contact/ContactForm";
import site from "@/data/site";
import { emailLink, whatsappLink } from "@/lib/contact";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-6 lg:px-[60px] py-12 bg-white"
    >
      {/* Five Online exact #book-call black rounded-[15px] container */}
      <div className="max-w-[1140px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-black rounded-[15px] p-4 md:p-5">
          {/* Left column: Studio intro + white rounded-[10px] fit cards */}
          <div className="flex flex-col gap-3">
            <div className="text-white p-2">
              <p className="text-[13px] font-sans-body text-white/80">
                Want to build a website or web app with us?
              </p>
              <h2
                id="contact-title"
                className="font-sans-body text-[26px] md:text-[28px] leading-snug text-white mt-1"
              >
                Tell Us What You&apos;re Planning. Let&apos;s See How We Can Build It Together.
              </h2>
            </div>

            <div className="bg-white rounded-[10px] p-4 flex flex-col items-start gap-3">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-[#f3f3f3] border border-gray-200 flex items-center justify-center shrink-0">
                  <Image
                    src={site.logo}
                    alt="KreepyCode studio"
                    width={34}
                    height={37}
                    className="h-8 w-auto"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#232323]">
                    Direct Studio Collaboration
                  </p>
                  <p className="text-xs text-[#666666]">{site.tagline}</p>
                </div>
              </div>
              <p className="border border-dashed border-gray-300 p-2.5 rounded-[10px] text-[13px] text-[#333333] leading-relaxed w-full">
                We take on a focused number of builds at a time so every project
                receives direct design attention, clean engineering, and
                responsive QA—without outsourced layers.
              </p>
            </div>

            <div className="bg-white rounded-[10px] p-4 flex flex-col gap-2.5">
              <h3 className="font-sans-body text-[21px] font-medium text-[#232323]">
                Best fit if you are:
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-[13.5px] text-[#333333]">
                <li>Launching a modern business or startup website</li>
                <li>Redesigning a dated or slow site for better clarity</li>
                <li>Building a focused full-stack web app or MVP</li>
                <li>Looking for direct communication &amp; clean source code</li>
              </ul>
            </div>

            <div className="bg-white rounded-[10px] p-4 flex flex-col gap-2.5">
              <h3 className="font-sans-body text-[21px] font-medium text-[#232323]">
                What happens after you reach out:
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-[13.5px] text-[#333333]">
                <li>Personal review of your project brief &amp; references</li>
                <li>Honest scope &amp; architecture recommendation</li>
                <li>Transparent quote &amp; realistic milestone plan</li>
                <li>Direct kickoff once scope is agreed</li>
              </ul>
            </div>
          </div>

          {/* Right column: Working Contact Form + Email/Scope note */}
          <div className="flex flex-col gap-3">
            <ContactForm />

            <div className="bg-white rounded-[10px] p-4 flex flex-col gap-2.5 mt-auto">
              <p className="text-[13px] bg-[#ff00000d] border border-dashed border-gray-300 p-2.5 rounded-[10px] text-[#333333]">
                <strong>NOTE:</strong> Starter packages begin at ₹8,000
                (Frontend) and ₹16,000 (Full-Stack). Final pricing depends on
                agreed scope and requirements.
              </p>
              <p className="text-[13px] text-[#333333]">
                Prefer direct email or chat?{" "}
                <a
                  href={emailLink()}
                  className="font-semibold underline underline-offset-2 text-black"
                >
                  {site.contact.email}
                </a>{" "}
                ·{" "}
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-2 text-black"
                >
                  WhatsApp ↗
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
