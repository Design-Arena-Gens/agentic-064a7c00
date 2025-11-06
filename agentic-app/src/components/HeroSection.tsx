"use client";

import { useEffect, useState } from "react";

const messages = [
  "Early detection. Integrated care. Healthier communities.",
  "Digital public goods powering equitable NCD services.",
  "Every screening recorded. Every referral followed through.",
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % messages.length);
    }, 4400);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-900 via-sky-800 to-blue-700 px-8 py-20 text-white shadow-xl sm:px-16 lg:px-24">
      <div className="absolute inset-0 opacity-30">
        <svg
          aria-hidden="true"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gridGradient" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <pattern
            id="grid"
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path d="M36 0H0V36" fill="none" stroke="url(#gridGradient)" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <div className="relative mx-auto flex max-w-5xl flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em]">
            National NCD Portal
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-300" />
          </p>
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Unified intelligence for tackling Non-Communicable Diseases across
            India
          </h1>
          <p className="text-lg text-sky-100 sm:text-xl">
            Harness data-driven planning, digital care pathways, and nationwide
            collaboration to prevent and control NCDs. Built for program
            managers, clinicians, and frontline workers driving better outcomes.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#indicators"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-sky-900 transition hover:bg-sky-50"
            >
              View national indicators
            </a>
            <a
              href="#knowledge"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 transition hover:text-sky-100 hover:underline"
            >
              Explore knowledge hub
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
        <div className="relative w-full max-w-sm space-y-6 rounded-3xl bg-white/10 p-6 backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-100">
            Mission Pulse
          </p>
          <p className="text-balance text-lg font-semibold leading-relaxed text-white">
            {messages[activeIndex]}
          </p>
          <div className="flex items-center gap-2">
            {messages.map((_, index) => (
              <span
                key={index}
                className={`h-1 w-full rounded-full transition ${
                  index === activeIndex ? "bg-white" : "bg-white/30"
                }`}
              />
            ))}
          </div>
          <div className="space-y-3 rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-sky-100">
            <div className="flex items-center justify-between">
              <span>States onboarded</span>
              <span className="font-semibold text-white">28 + 8 UTs</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Facility reporting compliance</span>
              <span className="font-semibold text-emerald-200">94%</span>
            </div>
            <div className="flex items-center justify-between">
              <span>ABDM alignment</span>
              <span className="font-semibold text-white">Federated &amp; secure</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-sky-100">
            <span>Last sync: 5 minutes ago</span>
            <span>Source: MoHFW NCD Division</span>
          </div>
        </div>
      </div>
    </section>
  );
}
