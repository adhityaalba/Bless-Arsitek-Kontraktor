import Image from "next/image";
import Link from "next/link";
import { business } from "@/content/business";
import type { Dict, Locale } from "@/content/dictionaries";

export function Footer({ lang, dict }: { lang: Locale; dict: Dict }) {
  const home = `/${lang}`;
  const explore = [
    { href: `${home}#layanan`, label: dict.nav.services },
    { href: `${home}#gaya`, label: dict.nav.styles },
    { href: `${home}/portofolio`, label: dict.nav.portfolio },
    { href: `${home}#alur`, label: dict.nav.process },
    { href: `${home}#kontak`, label: dict.nav.contact },
  ];
  const follow = [
    { href: business.social.instagram, label: "Instagram" },
    { href: business.social.tiktok, label: "TikTok" },
    { href: business.social.youtube, label: "YouTube" },
    { href: business.social.facebook, label: "Facebook" },
  ];
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Image src="/images/logo.png" alt={business.name} width={382} height={381} className="footer__logo" />
            <p className="footer__about">{dict.footer.about}</p>
          </div>
          <nav aria-label={dict.footer.explore}>
            <h2>{dict.footer.explore}</h2>
            <ul>
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={dict.footer.follow}>
            <h2>{dict.footer.follow}</h2>
            <ul>
              {follow.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer__base">
          <p>
            © 2026 {business.name}. {dict.footer.rights}
          </p>
          <p>{dict.footer.illustration}</p>
        </div>
      </div>
    </footer>
  );
}
