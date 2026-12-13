"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WaButton } from "@/components/ui/WaButton";
import { locales, type Dict, type Locale } from "@/content/dictionaries";

type Props = { lang: Locale; dict: Dict };

export function Header({ lang, dict }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const onHome = pathname === `/${lang}`;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
  const links = [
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
      <header className={`header${solid || open || !onHome ? " is-solid" : ""}`}>
        <div className="container header__bar">
          <Link href={home} className="brand" title={dict.nav.home} onClick={() => setOpen(false)}>
            <Image src="/images/logo-mark.png" alt="" width={382} height={236} className="brand__mark" priority />
            <span className="brand__name" aria-hidden>
              <b>BLESS</b>
              <span>Arsitek &amp; Kontraktor</span>
            </span>
          </Link>
          <nav className="nav" aria-label={dict.nav.menu}>
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header__tools">
            {langSwitch}
            <WaButton message={dict.wa.general} size="sm" className="header__cta">
              {dict.nav.cta}
            </WaButton>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? dict.nav.close : dict.nav.menu}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} inert={!open}>
        {links.map((l, i) => (
          <Link key={l.href} href={l.href} className="mobile-menu__link" onClick={() => setOpen(false)}>
            <small>{String(i + 1).padStart(2, "0")}</small>
            {l.label}
          </Link>
        ))}
        <WaButton message={dict.wa.general}>{dict.hero.cta}</WaButton>
      </div>
    </>
  );
}
