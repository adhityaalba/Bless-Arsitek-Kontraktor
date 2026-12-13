"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WaButton } from "@/components/ui/WaButton";
import { business } from "@/content/business";
import { locales, type Dict, type Locale } from "@/content/dictionaries";

type Props = { lang: Locale; dict: Dict };

/**
 * Navbar: logo dan nama di kiri, empat tautan utama, pilihan bahasa dan satu aksi.
 * Di atas gambar hero latarnya bening dan teksnya terang; setelah hero lewat ia
 * menjadi bidang batu. Tautan bagian yang sedang dibaca diberi garis emas.
 */
export function Header({ lang, dict }: Props) {
  const pathname = usePathname();
  const onHome = pathname === `/${lang}`;
  const [open, setOpen] = useState(false);
  const [overPicture, setOverPicture] = useState(onHome);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const hero = onHome ? document.getElementById("top") : null;
    const update = () => setOverPicture(hero ? hero.getBoundingClientRect().bottom > 64 : false);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onHome]);

  // Bagian yang sedang melewati tengah layar menandai tautannya.
  useEffect(() => {
    if (!onHome || !("IntersectionObserver" in window)) return;
    const seen = new Map<string, boolean>();
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) seen.set(entry.target.id, entry.isIntersecting);
        setCurrent(["layanan", "karya", "alur", "kontak"].find((id) => seen.get(id)) ?? "");
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["layanan", "karya", "alur", "kontak"]) {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    }
    return () => spy.disconnect();
  }, [onHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 64rem)");
    const onWide = () => mq.matches && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  const home = `/${lang}`;
  const barLinks = [
    { id: "layanan", href: `${home}#layanan`, label: dict.nav.services },
    { id: "karya", href: `${home}#karya`, label: dict.nav.work },
    { id: "alur", href: `${home}#alur`, label: dict.nav.process },
    { id: "kontak", href: `${home}#kontak`, label: dict.nav.contact },
  ];
  const menuLinks = [
    { href: `${home}#layanan`, label: dict.nav.services },
    { href: `${home}#gaya`, label: dict.nav.styles },
    { href: `${home}/portofolio`, label: dict.nav.portfolio },
    { href: `${home}#alur`, label: dict.nav.process },
    { href: `${home}#faq`, label: dict.nav.faq },
    { href: `${home}#kontak`, label: dict.nav.contact },
  ];
  /** Ganti bahasa menuju halaman yang sama pada locale lain. */
  const switchTo = (target: Locale) => pathname.replace(/^\/[^/]+/, `/${target}`);

  const langSwitch = (
    <nav className="lang" aria-label={dict.nav.language}>
      {locales.map((l) => (
        <Link key={l} href={switchTo(l)} hrefLang={l} aria-current={l === lang ? "true" : undefined} onClick={() => setOpen(false)}>
          {l.toUpperCase()}
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      <header className="bar" data-over={overPicture ? "picture" : "ground"} data-menu={open}>
        <div className="wrap bar__in">
          <Link href={home} title={dict.nav.home} className="bar__brand" onClick={() => setOpen(false)}>
            <Image src="/images/logo-mark.png" alt="" width={382} height={236} className="bar__mark" priority />
            <span>{business.name}</span>
          </Link>
          <nav className="bar__nav" aria-label={dict.nav.menu}>
            {barLinks.map((l, i) => (
              <Link key={l.href} href={l.href} aria-current={onHome && current === l.id ? "true" : undefined} style={{ "--k": i + 1 } as React.CSSProperties}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="bar__tools">
            {langSwitch}
            <WaButton message={dict.wa.general} size="sm" className="bar__cta">
              {dict.nav.cta}
            </WaButton>
            <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
              <span className="menu-btn__icon" aria-hidden="true" />
              {open ? dict.nav.close : dict.nav.menu}
            </button>
          </div>
        </div>
        <span className="bar__progress" aria-hidden="true" />
      </header>
      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} inert={!open}>
        {menuLinks.map((l) => (
          <Link key={l.href} href={l.href} className="mobile-menu__link" onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        {langSwitch}
        <WaButton message={dict.wa.general} className="btn--block">
          {dict.hero.cta}
        </WaButton>
      </div>
    </>
  );
}
