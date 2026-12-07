"use client";

import { getCopy, STACK, type Lang } from "@/lib/content";

export function Marquee({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  const doubled = [...STACK, ...STACK];

  return (
    <section
      aria-label={t.marquee.label}
      className="relative overflow-hidden border-b border-[#e2e8f0] bg-[#f8fafc] py-6"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#f8fafc] to-transparent sm:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#f8fafc] to-transparent sm:w-40" />

      <div className="flex marquee-track w-max gap-10 sm:gap-14">
        {doubled.map((s, i) => (
          <span
            key={`${s}-${i}`}
            className="flex shrink-0 items-center gap-10 font-mono text-sm tracking-wide whitespace-nowrap text-[#64748b] sm:gap-14 sm:text-base"
          >
            <span className="text-[#f97316]">◆</span>
            <span className="transition-colors hover:text-[#0f172a]">{s}</span>
          </span>
        ))}
      </div>
    </section>
  );
}


