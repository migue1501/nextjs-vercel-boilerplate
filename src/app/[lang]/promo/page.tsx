import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Reveal, Stagger, Item } from "@/components/motion/reveal";
import { getCopy, LANGS, SITE, type Lang } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { PROMO_COPY, getPromoWhatsAppLink, isPromoActive, promoConfig } from "@/config/promo";

// Promo content is controlled in src/config/promo.ts (enabled + copy).
// Update the config and redeploy to activate/deactivate or edit future promos.

type Params = Promise<{ lang: string }>;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) return {};
  await connection();
  const l = lang as Lang;
  const c = PROMO_COPY[l];
  const enabled = isPromoActive();
  const path = `/${l}/promo`;
  return buildMetadata({
    title: enabled ? c.metaTitle : c.disabledTitle,
    description: c.metaDescription,
    path,
    locale: l === "es" ? "es_ES" : "en_US",
    alternates: {
      language: { es: "/es/promo", en: "/en/promo", "x-default": "/es/promo" },
    },
  });
}

export default async function PromoPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  await connection();
  const l = lang as Lang;
  const t = getCopy(l);
  const c = PROMO_COPY[l];
  const enabled = isPromoActive();
  const wa = getPromoWhatsAppLink(l);
  const homeHref = l === "es" ? "/" : `/${l}`;

  if (!enabled) {
    return (
      <article className="relative min-h-screen bg-[#f8fafc] pt-28 pb-24 sm:pt-32">
        <div aria-hidden className="grid-dots absolute inset-0 opacity-40" />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-72"
          style={{ background: "radial-gradient(60% 100% at 50% 0%, rgba(249,115,22,0.14), transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-6">
          <nav aria-label="breadcrumb" className="font-mono text-[11.5px] text-[#94a3b8]">
            <Link href={homeHref} className="transition-colors hover:text-[#f97316]">~/nsat</Link>
            <span className="mx-2 text-[#cbd5e1]">/</span>
            <span className="text-[#f97316]">promo</span>
          </nav>
          <Reveal>
            <p className="mt-8 inline-flex rounded-full border border-[#f97316]/30 bg-[#f97316]/10 px-4 py-1.5 font-mono text-xs tracking-[0.16em] text-[#ea580c] uppercase">
              {c.badge}
            </p>
            <h1 className="mt-5 text-[clamp(2rem,5vw,3.25rem)] leading-[1.05] font-bold tracking-tight text-[#0f172a]">
              {c.disabledTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#64748b]">{c.disabledText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#f97316] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#ea580c] focus-visible:ring-2 focus-visible:ring-[#f97316]/50 focus-visible:outline-none"
              >
                {c.disabledCta} <span aria-hidden>→</span>
              </a>
              <Link
                href={homeHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-white px-7 py-3.5 text-sm font-semibold text-[#0f172a] transition-all hover:border-[#f97316]/50"
              >
                {l === "es" ? "Ir al inicio" : "Go to home"}
              </Link>
            </div>
            <p className="mt-8 font-mono text-xs text-[#94a3b8]">
              {SITE.phone} · {SITE.email}
            </p>
          </Reveal>
        </div>
      </article>
    );
  }

  return (
    <article className="relative min-h-screen bg-[#f8fafc] pt-28 pb-24 sm:pt-32">
      <div aria-hidden className="grid-dots absolute inset-0 opacity-40" />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[420px]"
        style={{ background: "radial-gradient(70% 100% at 50% 0%, rgba(249,115,22,0.16), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <nav aria-label="breadcrumb" className="font-mono text-[11.5px] text-[#94a3b8]">
          <Link href={homeHref} className="transition-colors hover:text-[#f97316]">~/nsat</Link>
          <span className="mx-2 text-[#cbd5e1]">/</span>
          <span className="text-[#f97316]">promo</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <Reveal>
            <p className="inline-flex rounded-full border border-[#f97316]/35 bg-[#f97316]/10 px-4 py-1.5 font-mono text-xs tracking-[0.16em] text-[#ea580c] uppercase">
              {c.badge} · {l === "es" ? "todo diciembre 2026" : "all December 2026"}
            </p>
            <h1 className="mt-5 text-[clamp(2.2rem,5.2vw,3.8rem)] leading-[1.04] font-bold tracking-tight text-[#0f172a]">
              <span className="text-gradient">{c.title}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#64748b] sm:text-xl">{c.subtitle}</p>

            <div className="mt-8 flex flex-wrap items-end gap-4 rounded-2xl border border-[#e2e8f0] bg-white p-5 sm:p-6">
              <div>
                <p className="font-mono text-xs tracking-widest text-[#94a3b8] uppercase">{l === "es" ? "Landing Express" : "Landing Express"}</p>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="font-mono text-lg text-[#94a3b8] line-through">{promoConfig.prices.landingPromoOld}</span>
                  <span className="text-5xl font-bold tracking-tight text-[#f97316] sm:text-6xl">{promoConfig.prices.landingPromo}</span>
                  <span className="text-sm text-[#64748b]">USD</span>
                </div>
                <p className="mt-2 text-sm text-[#64748b]">
                  {l === "es"
                    ? `Con subdominio gratis. Con dominio .com propio: ${promoConfig.prices.landingWithDomain} USD.`
                    : `With free subdomain. With your own .com domain: ${promoConfig.prices.landingWithDomain} USD.`}
                </p>
              </div>
              <div className="ml-auto flex flex-wrap gap-3">
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f97316] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#ea580c] glow-orange focus-visible:ring-2 focus-visible:ring-[#f97316]/50 focus-visible:outline-none"
                >
                  {c.cta} <span aria-hidden>→</span>
                </a>
              </div>
            </div>
            <p className="mt-3 font-mono text-xs text-[#94a3b8]">{c.ctaHint}</p>

            <Stagger className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {c.highlights.map((h) => (
                <Item key={h.label} className="rounded-xl border border-[#e2e8f0] bg-white p-4 text-center">
                  <p className="text-xl font-bold text-[#f97316] sm:text-2xl">{h.value}</p>
                  <p className="mt-1 font-mono text-[11px] tracking-wide text-[#94a3b8] uppercase">{h.label}</p>
                </Item>
              ))}
            </Stagger>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={0.05}>
              <section className="rounded-2xl border border-[#e2e8f0] bg-white p-6 sm:p-7">
                <h2 className="text-lg font-semibold text-[#0f172a]">{c.includesTitle}</h2>
                <ul className="mt-4 space-y-3">
                  {c.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#64748b]">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-green-500/15 text-green-600">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
            <Reveal delay={0.08}>
              <section className="rounded-2xl border border-[#f97316]/25 bg-[#fff7ed] p-6 sm:p-7">
                <h2 className="text-lg font-semibold text-[#0f172a]">{c.termsTitle}</h2>
                <ul className="mt-4 space-y-2.5">
                  {c.terms.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#64748b]">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#f97316]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5">
                <p className="font-mono text-xs leading-relaxed text-[#94a3b8]">{c.priceNote}</p>
                <div className="mt-4 flex flex-wrap gap-3 font-mono text-sm">
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="text-green-600 transition-colors hover:text-green-700">
                    WhatsApp {promoConfig.whatsappDisplay}
                  </a>
                  <span className="text-[#94a3b8]">·</span>
                  <a href={`mailto:${promoConfig.email}`} className="text-[#0f172a] transition-colors hover:text-[#f97316]">
                    {promoConfig.email}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-[#e2e8f0] pt-8">
            <Link href={`${homeHref}#precios`} className="text-sm text-[#64748b] transition-colors hover:text-[#f97316]">
              {l === "es" ? "← Ver todos los precios" : "← See all pricing"}
            </Link>
            <Link href={`${homeHref}#contacto`} className="text-sm text-[#64748b] transition-colors hover:text-[#f97316]">
              {t.nav.contacto}
            </Link>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
