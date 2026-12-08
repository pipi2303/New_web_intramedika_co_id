"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang, type Lang } from "@/lib/i18n";
import { useModal } from "./ModalProvider";
import { TEAM_PAGES } from "./Team";

/** Menu navbar dan section yang "dimiliki" tiap menu (untuk garis aktif saat scroll). */
const MENU = [
  { key: "beranda", href: "/", label: "Beranda", sections: ["beranda", "s2"] },
  { key: "solusi", href: "/#s3", label: "Solusi", sections: ["s3", "s4"] },
  { key: "ekosistem", href: "/#s5", label: "Ekosistem", sections: ["s5"] },
  { key: "ai", href: "/#s6", label: "AI Kesehatan", sections: ["s6"] },
  { key: "produk", href: "/#s10", label: "Produk", sections: ["s7", "s8", "s9", "s10", "s11", "s12"] },
  { key: "tentang", href: "/#tentang", label: "Tentang Kami", sections: ["tentang", "s13"] },
  { key: "faq", href: "/#faq", label: "F.A.Q", sections: ["faq"] },
] as const;

const PROFIL_HREF = TEAM_PAGES[0].href;

export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const { openContact } = useModal();
  const pathname = usePathname();
  const path = pathname.replace(/\/$/, "") || "/";
  const isHome = path === "/";
  const isProfil = TEAM_PAGES.some((p) => p.href === `${path}/`);

  const [active, setActive] = useState<string | null>("beranda");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  // Garis bawah menu: geser ke link yang aktif
  const moveLine = useCallback(() => {
    const nav = navRef.current,
      line = lineRef.current;
    if (!nav || !line) return;
    const a = nav.querySelector<HTMLElement>("a.active:not(.ddi)");
    if (!a || !a.offsetWidth) {
      line.style.opacity = "0";
      return;
    }
    const r = a.getBoundingClientRect(),
      n = nav.getBoundingClientRect();
    line.style.width = `${r.width}px`;
    line.style.transform = `translateX(${r.left - n.left}px)`;
    line.style.opacity = "1";
  }, []);

  // Scrollspy (hanya di halaman utama) + latar navbar saat di-scroll
  useEffect(() => {
    const currentActive = isProfil ? "profil" : isHome ? "beranda" : null;
    if (!isHome) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sinkron dengan rute aktif
      setActive(currentActive);
      setScrolled(isProfil || window.scrollY > 10);
      if (isProfil) return;
    }
    let tick = false;
    const update = () => {
      tick = false;
      setScrolled(isProfil || window.scrollY > 10);
      if (!isHome) return;
      const bar = document.getElementById("topbar");
      const y = window.scrollY + (bar?.offsetHeight ?? 0) + window.innerHeight * 0.25;
      let act: string = "beranda";
      let last: { key: string; el: HTMLElement } | null = null;
      for (const m of MENU) {
        for (const id of m.sections) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (el.getBoundingClientRect().top + window.scrollY <= y) act = m.key;
          if (!last || el.offsetTop > last.el.offsetTop) last = { key: m.key, el };
        }
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && last && last.el.getBoundingClientRect().bottom <= window.innerHeight + 2) act = last.key;
      setActive(act);
    };
    const onScroll = () => {
      if (!tick) {
        tick = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, isProfil]);

  useEffect(() => {
    moveLine();
  }, [active, lang, moveLine]);

  useEffect(() => {
    window.addEventListener("resize", moveLine);
    window.addEventListener("load", moveLine);
    document.fonts?.ready.then(moveLine);
    return () => {
      window.removeEventListener("resize", moveLine);
      window.removeEventListener("load", moveLine);
    };
  }, [moveLine]);

  // Klik Beranda/logo saat sudah di halaman utama: scroll halus ke atas
  const toTop = (e: React.MouseEvent) => {
    if (!isHome) return;
    e.preventDefault();
    if (window.location.hash) window.history.pushState(window.history.state, "", window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nextLang: Lang = lang === "id" ? "en" : "id";

  return (
    <header id="topbar" className={`fixed top-0 inset-x-0 z-40${scrolled ? " scrolled" : ""}`}>
      <div className="relative px-5 lg:px-[6.35vw] pt-7 pb-4 lg:pt-[1.7vw] lg:pb-[1.5vw] flex items-center justify-between gap-4 max-w-[1400px] mx-auto">
        <Link
          href="/"
          onClick={toTop}
          className="shrink-0 block"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- logo statis, static export tanpa optimasi gambar */}
          <img
            src="/assets/logo-intramedika-tm.png"
            alt="Intramedika"
            width={170}
            height={25}
            className="w-[170px] h-auto lg:w-[13vw] object-contain"
          />
        </Link>

        <nav
          ref={navRef}
          id="mainnav"
          className="hidden lg:flex relative ml-auto mr-[3vw] gap-[1.5vw] text-[clamp(13px,1.07vw,18px)] font-medium text-[#1d2b4f]"
        >
          <span ref={lineRef} id="navline" aria-hidden="true" />
          {MENU.slice(0, 1).map((m) => (
            <Link key={m.key} href={m.href} onClick={toTop} className={active === m.key ? "active" : undefined}>
              {t(m.label)}
            </Link>
          ))}
          <div className="navdd">
            <Link
              href={PROFIL_HREF}
              className={`ddtop${active === "profil" ? " active" : ""}`}
              aria-haspopup="true"
            >
              {t("Profil")}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </Link>
            <div className="ddmenu">
              {TEAM_PAGES.map((p) => {
                const current = p.href === `${path}/`;
                return (
                  <Link key={p.key} href={p.href} className={`ddi${current ? " active" : ""}`} aria-current={current ? "page" : undefined}>
                    {t(p.label)}
                  </Link>
                );
              })}
            </div>
          </div>
          {MENU.slice(1).map((m) =>
            m.key === "produk" ? (
              <div key={m.key} className="navdd">
                <Link href={m.href} className={`ddtop${active === m.key ? " active" : ""}`} aria-haspopup="true">
                  {t(m.label)}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>
                <div className="ddmenu">
                  <a href="https://www.intraclinic.co.id" className="ddi" target="_blank" rel="noopener noreferrer">IntraClinic</a>
                  <a href="https://www.intradoc.co.id" className="ddi" target="_blank" rel="noopener noreferrer">IntraDoc</a>
                </div>
              </div>
            ) : (
              <Link key={m.key} href={m.href} className={active === m.key ? "active" : undefined}>
                {t(m.label)}
              </Link>
            )
          )}
          {/* <a
            href="#kontak"
            onClick={(e) => {
              e.preventDefault();
              openContact();
            }}
          >
            {t("Kontak")}
          </a> */}
        </nav>

        <button
          id="langsw"
          type="button"
          onClick={() => setLang(nextLang)}
          aria-label={lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
          title={lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
          className="text-sm lg:text-[clamp(13px,1.1vw,18px)] font-extrabold text-navy flex items-center gap-[0.5em] px-3 py-1.5 lg:mr-[0.4vw] rounded-full border border-transparent bg-transparent hover:border-g6 hover:text-g9 transition-colors"
        >
          <span aria-hidden="true" className="inline-block w-6 h-4 lg:w-[1.45vw] lg:h-[0.95vw] rounded-[2px] overflow-hidden shadow-sm">
            {lang === "id" ? (
              <>
                <span className="block h-1/2 bg-red-600" />
                <span className="block h-1/2 bg-white" />
              </>
            ) : (
              <svg viewBox="0 0 60 30" preserveAspectRatio="none" className="block w-full h-full">
                <rect width="60" height="30" fill="#012169" />
                <path d="M0 0L60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
                <path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" strokeWidth="2.5" />
                <path d="M30 0V30M0 15H60" stroke="#fff" strokeWidth="10" />
                <path d="M30 0V30M0 15H60" stroke="#C8102E" strokeWidth="6" />
              </svg>
            )}
          </span>
          {lang.toUpperCase()}
        </button>
      </div>
    </header>
  );
}
