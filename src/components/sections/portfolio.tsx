"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, Stagger, Item } from "@/components/motion/reveal";
import { FEATURED, IMAGES, SITE, getCopy, type Lang } from "@/lib/content";

export function Portfolio({ lang }: { lang: Lang }) {
  const t = getCopy(lang);
  const reduce = useReducedMotion();

  return (
    <section id="portafolio" className="relative scroll-mt-24 overflow-hidden bg-nsat-ink py-20 sm:py-28">
      {/* backdrop image */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src={IMAGES.coding.src}
          alt=""
          fill
          sizes="100vw"
          quality={60}
          className="object-cover opacity-[0.14] saturate-[0.6]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-nsat-ink via-nsat-ink/92 to-nsat-ink" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-orange-500 uppercase">
              {t.portfolio.kicker}
            </p>
            <h2 className="mt-4 text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.06] font-bold tracking-tight">
              {t.portfolio.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
              {t.portfolio.subtitle}
            </p>
          </div>

          <Reveal delay={0.1}>
            <Link
              href={`${SITE.portfolio}/${lang}/portafolio`}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-orange group inline-flex items-center gap-2.5 rounded-full bg-orange-500 px-7 py-4 text-sm font-semibold text-[#0b1220] transition-all hover:bg-orange-400 hover:shadow-[0_18px_46px_-14px_rgba(249,115,22,0.9)] focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617] focus-visible:outline-none"
            >
              {t.portfolio.cta}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </Link>
          </Reveal>
        </div>

        {/* featured cards — 6 destacadas, 3 + 3 */}
        <Stagger className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((f) => (
            <Item key={f.slug} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500/45 hover:shadow-[0_24px_60px_-24px_rgba(249,115,22,0.4)]">
                {/* window bar */}
                <div className="flex items-center gap-2.5 border-b border-white/10 bg-white/[0.05] px-4 py-2.5">
                  <span className="flex shrink-0 gap-1.5" aria-hidden="true">
                    <i className="size-2.5 rounded-full bg-[#ff5f57]" />
                    <i className="size-2.5 rounded-full bg-[#febc2e]" />
                    <i className="size-2.5 rounded-full bg-[#28c840]" />
                  </span>
                  <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-1 font-mono text-[10.5px] text-slate-500">
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0" aria-hidden="true">
                      <rect x="4" y="10" width="16" height="10" rx="2" />
                      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    </svg>
                    <span className="truncate">nsat-portfolio.vercel.app/demos/{f.slug}</span>
                  </span>
                  <span className="hidden shrink-0 rounded-full border border-orange-500/40 bg-orange-500/10 px-2 py-0.5 font-mono text-[9.5px] font-bold tracking-wider text-orange-400 sm:inline">
                    ● LIVE
                  </span>
                </div>

                {/* preview */}
                <div className="relative aspect-[16/9] overflow-hidden bg-[#0b1220]">
                  <Image
                    src={`/images/previews/${f.slug}.jpg`}
                    alt={f.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-[#0b1220]/75 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide text-orange-300 backdrop-blur">
                    {f.category[lang]}
                  </span>
                </div>

                {/* body */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-semibold text-slate-100">{f.name}</h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-[13px] leading-relaxed text-slate-400">
                    {f.desc[lang]}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {f.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 font-mono text-[10px] text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                    <a
                      href={`${SITE.portfolio}/demos/${f.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 rounded-full border border-orange-500/50 px-3 py-1.5 font-mono text-[10.5px] font-bold text-orange-400 transition-colors hover:bg-orange-500 hover:text-[#0b1220] focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:outline-none"
                    >
                      {t.portfolio.demo}
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17 17 7M7 7h10v10" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            </Item>
          ))}
        </Stagger>

        <Reveal delay={0.15} className="mt-10">
          <div className="flex flex-col gap-5 rounded-2xl border border-orange-500/25 bg-gradient-to-r from-orange-500/10 via-transparent to-transparent p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <p className="text-sm leading-relaxed text-slate-300">{t.portfolio.note}</p>
              <p className="mt-2 font-mono text-[11.5px] text-slate-500">{t.portfolio.built}</p>
            </div>
            <motion.a
              href={`${SITE.portfolio}/${lang}/portafolio`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={reduce ? undefined : { x: 4 }}
              className="shrink-0 font-mono text-sm font-semibold text-orange-400 underline decoration-orange-500/40 underline-offset-4 transition-colors hover:text-orange-300"
            >
              nsat-portfolio.vercel.app/{lang}/portafolio →
            </motion.a>
          </div>
        </Reveal>

        <p className="mt-8 font-mono text-[11px] text-slate-600">{IMAGES.coding.credit}</p>
      </div>
    </section>
  );
}
