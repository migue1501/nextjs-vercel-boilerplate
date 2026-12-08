"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { getCopy, SITE, type Lang } from "@/lib/content";

const NAV = [
  { key: "servicios", href: "#servicios" },
  { key: "proceso", href: "#proceso" },
  { key: "portafolio", href: "#portafolio" },
  { key: "nosotros", href: "#nosotros" },
  { key: "faq", href: "#faq" },
  { key: "precios", href: "#precios" },
  { key: "contacto", href: "#contacto" },
] as const;

// `topDark` por defecto se deduce de la ruta: solo la home ("/", "/es", "/en")
// arranca con el hero oscuro. El logo original (artwork blanco) solo se usa
// sobre fondo oscuro; sobre fondos claros se usa la variante oscura
// (logo-nsat-dark.png), para que no se vea como un rectangulo blanco encima.
export function Header({ lang, topDark }: { lang: Lang; topDark?: boolean }) {
  const t = getCopy(lang);
  const other: Lang = lang === "es" ? "en" : "es";
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  const isHomePath = pathname === "/" || pathname === "/es" || pathname === "/en";
  const darkTop = topDark ?? isHomePath;
  // true => el header esta sobre el hero oscuro (logo original + texto claro)
  const onDark = darkTop && !scrolled && !open;
  const logoSrc = onDark ? "/images/logo-nsat.png" : "/images/logo-nsat-dark.png";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? "border-b border-[#e2e8f0] bg-[#f8fafc]/95 backdrop-blur-xl"
            : onDark
              ? "border-b border-white/10 bg-transparent"
              : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex w-[min(1180px,92%)] items-center justify-between gap-4 px-5 sm:px-6">
          {/* logo */}
          <Link href={lang === "es" ? "/" : `/${lang}`} className="flex items-center gap-2.5" aria-label={SITE.name}>
            <span className="flex size-14 items-center justify-center rounded-[12px]">
              <Image
                src={logoSrc}
                alt="NSAT Computers"
                width={48}
                height={48}
                priority
                loading="eager"
                className="size-14 object-contain"
              />
            </span>
            <span className="leading-none">
              <span className={`block text-[14px] font-bold tracking-tight ${onDark ? "text-white" : "text-[#0f172a]"}`}>NSAT</span>
              <span className="block font-mono text-[10px] tracking-[0.18em] text-[#f97316] uppercase">
                Computers
              </span>
            </span>
          </Link>

          {/* desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV.map((n) => (
              <Link
                key={n.key}
                href={n.href}
                className={`relative rounded-10 px-3 py-2 text-[13.5px] transition-colors hover:text-[#f97316] focus-visible:ring-2 focus-visible:ring-[#f97316]/60 focus-visible:outline-none ${onDark ? "text-[#cbd5e1]" : "text-[#64748b]"}`}
              >
                {t.nav[n.key]}
              </Link>
            ))}
            <Link
              href="#contacto"
              className="hidden rounded-full bg-[#f97316] px-5 py-2.5 text-[13.5px] font-semibold text-[#ffffff] transition-all hover:bg-[#ea580c] hover:shadow-[0_12px_30px_-12px_rgba(249,115,22,0.9)] focus-visible:ring-2 focus-visible:ring-[#f97316] focus-visible:outline-none sm:inline-flex"
            >
              {t.nav.cta}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            {/* language switch */}
            <Link
              href={other === "es" ? "/" : `/${other}`}
              hrefLang={other}
              className={`flex size-9 items-center justify-center rounded-10 border font-mono text-[11.5px] font-bold transition-all hover:border-[#f97316]/60 hover:text-[#f97316] focus-visible:ring-2 focus-visible:ring-[#f97316] focus-visible:outline-none ${onDark ? "border-white/25 text-[#cbd5e1]" : "border-[#e2e8f0] text-[#64748b]"}`}
              aria-label={t.nav.langLabel}
              title={t.nav.langLabel}
            >
              {t.nav.lang}
            </Link>

            {/* mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? t.nav.close : t.nav.menu}
              aria-expanded={open}
              className={`flex size-9 items-center justify-center rounded-10 border transition-colors hover:border-[#f97316]/50 focus-visible:ring-2 focus-visible:ring-[#f97316] focus-visible:outline-none lg:hidden ${onDark ? "border-white/25 text-white" : "border-[#e2e8f0] text-[#0f172a]"}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#e2e8f0] bg-[#f8fafc]/95 backdrop-blur-xl lg:hidden"
            >
              <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-6" aria-label="Mobile">
                {NAV.map((n, i) => (
                  <motion.div
                    key={n.key}
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.06 }}
                  >
                    <Link
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-10 px-3 py-3 text-[15px] text-[#0f172a] transition-colors hover:bg-[#f97316]/10 hover:text-[#ea580c]"
                    >
                      {t.nav[n.key]}
                      <span className="font-mono text-xs text-[#64748b]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-3 flex flex-col gap-2.5 pt-3 border-t border-[#e2e8f0]"
                >
                  <Link
                    href="#contacto"
                    onClick={() => setOpen(false)}
                    className="rounded-full bg-[#f97316] px-5 py-3 text-center text-sm font-semibold text-[#ffffff]"
                  >
                    {t.nav.cta}
                  </Link>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#25d366]/40 bg-[#25d366]/12 px-5 py-3 text-center text-sm font-semibold text-[#25d366]"
                  >
                    WhatsApp
                  </a>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* backdrop debajo del drawer */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-white/65 backdrop-blur-xs lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

