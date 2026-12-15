"use client";

import { useEffect, useState, type FormEvent } from "react";
import { emailLink, gmailComposeLink, whatsappLink } from "@/lib/contact";

const PROJECT_TYPES = [
  "Business website",
  "Website redesign",
  "Full-stack web application",
  "UI/UX design",
  "Performance & SEO optimisation",
  "Custom web application",
  "Development support",
];

const BUDGET_OPTIONS = [
  "Not sure yet",
  "₹8,000 – ₹15,000",
  "₹16,000 – ₹35,000",
  "₹35,000+",
  "Hourly support (₹750/hr)",
];

interface PreparedBrief {
  subject: string;
  body: string;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [prepared, setPrepared] = useState<PreparedBrief | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail && PROJECT_TYPES.includes(custom.detail)) {
        setProjectType(custom.detail);
      }
    };
    window.addEventListener("kreepycode:select-project", handler);
    return () => window.removeEventListener("kreepycode:select-project", handler);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setCopied(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDesc = description.trim();

    if (!trimmedName || !trimmedEmail || !projectType || !trimmedDesc) {
      setError("Please fill in your name, email, project type, and description.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    const subject = `${projectType} Enquiry from ${trimmedName} — KreepyCode`;
    const body = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Project Type: ${projectType}`,
      `Estimated Budget: ${budget}`,
      "",
      "Project Description:",
      trimmedDesc,
    ].join("\n");

    setPrepared({ subject, body });
    window.location.href = emailLink(subject, body);
  }

  async function handleCopy() {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(
        `${prepared.subject}\n\n${prepared.body}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const inputClasses =
    "mt-1 w-full rounded-[8px] border border-gray-300 bg-[#fafafa] px-3.5 py-2.5 text-[14px] text-[#232323] placeholder:text-[#888888] focus:border-black focus:bg-white focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-[10px] p-5 md:p-6 flex flex-col gap-4"
    >
      <div className="border-b border-gray-200 pb-3">
        <h4 className="font-sans-body text-[20px] font-semibold text-[#232323]">
          Start a Project
        </h4>
        <p className="text-[13px] text-[#555555] mt-0.5">
          Share your requirements—we review every brief personally.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <label className="block text-[13px] font-medium text-[#232323]">
          Name <span className="text-[var(--color-ember)]">*</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputClasses}
          />
        </label>

        <label className="block text-[13px] font-medium text-[#232323]">
          Email <span className="text-[var(--color-ember)]">*</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={200}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClasses}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <label className="block text-[13px] font-medium text-[#232323]">
          Project Type <span className="text-[var(--color-ember)]">*</span>
          <select
            name="projectType"
            required
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className={inputClasses}
          >
            <option value="" disabled>
              Select project type
            </option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-[13px] font-medium text-[#232323]">
          Estimated Budget
          <select
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={inputClasses}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-[13px] font-medium text-[#232323]">
        Project Description <span className="text-[var(--color-ember)]">*</span>
        <textarea
          name="description"
          required
          rows={4}
          maxLength={2000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what you want to build, key features, and your timeline."
          className={inputClasses}
        />
      </label>

      {error && (
        <p
          role="alert"
          className="rounded-[8px] border border-[var(--color-ember)]/30 bg-[#fff5f4] px-3.5 py-2 text-[13px] text-[#9e2315]"
        >
          {error}
        </p>
      )}

      <button type="submit" className="btn-fo-primary w-full justify-center">
        Send Brief via Email →
      </button>

      {prepared && (
        <div
          role="status"
          className="rounded-[10px] border border-gray-200 bg-[#f8f8f8] p-4"
        >
          <p className="text-[13px] font-semibold text-[#232323]">
            Your brief is ready to send
          </p>
          <p className="mt-1 text-[12.5px] text-[#555555]">
            If your mail client didn&apos;t open, use Gmail, WhatsApp, or Copy
            below:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={gmailComposeLink(prepared.subject, prepared.body)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-fo-primary !py-1.5 !px-3.5 !text-xs"
            >
              Open in Gmail ↗
            </a>
            <a
              href={whatsappLink(prepared.body)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-fo-secondary !py-1.5 !px-3.5 !text-xs"
            >
              Send on WhatsApp ↗
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-full border border-gray-300 bg-white px-3.5 py-1.5 text-xs font-medium text-[#232323] hover:bg-gray-100"
            >
              {copied ? "Copied ✓" : "Copy Brief"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
