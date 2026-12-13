import Link from "next/link";
import { heroSrcSet } from "@/components/hero/heroImages";
import { business } from "@/content/business";
import type { Dict, Locale } from "@/content/dictionaries";
import { waLink } from "@/lib/whatsapp";

/** Penutup: separuh foto (sketsa dari dekat), separuh menu besar di atas bidang emas. */
export function Footer({ lang, dict }: { lang: Locale; dict: Dict }) {
  const home = `/${lang}`;
  const menu = [
    { href: `${home}#layanan`, label: dict.nav.services },
    { href: `${home}#gaya`, label: dict.nav.styles },
    { href: `${home}/portofolio`, label: dict.nav.portfolio },
    { href: `${home}#alur`, label: dict.nav.process },
    { href: `${home}#faq`, label: dict.nav.faq },
    { href: `${home}#kontak`, label: dict.nav.contact },
  ];
  const social = [
    { href: business.social.instagram, label: "Instagram" },
    { href: business.social.tiktok, label: "TikTok" },
    { href: business.social.youtube, label: "YouTube" },
    { href: business.social.facebook, label: "Facebook" },
  ];
  const wa = waLink(dict.wa.general);
  const { address } = business;
  return (
    <footer className="ftr">
      <div className="frame ftr__photo">
        <picture>
          <img src="/images/hero/sketch-l-1600.webp" srcSet={heroSrcSet("sketch", "l")} sizes="(min-width: 64rem) 110vw, 220vw" alt={dict.footer.photoAlt} loading="lazy" decoding="async" />
        </picture>
      </div>
      <div className="ftr__field" data-field="gold">
        <Link href={home} className="ftr__brand" title={dict.nav.home}>
          {business.name}
        </Link>
        <nav className="ftr__menu" aria-label={dict.nav.menu}>
          {menu.map((item, i) => (
            <Link key={item.href} href={item.href} className="t-title" data-reveal style={{ "--i": i } as React.CSSProperties}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ftr__blocks">
          <div>
            <p className="t-small soft">{dict.footer.contact}</p>
            <address>
              {address.street}, {address.area}, {address.city}, {address.region} {address.postalCode}
            </address>
            {wa && (
              <a className="link tnum" href={wa} target="_blank" rel="noopener noreferrer">
                WhatsApp {business.whatsappDisplay}
              </a>
            )}
            <a className="link" href={`mailto:${business.email}`}>
              {business.email}
            </a>
          </div>
          <div>
            <p className="t-small soft">{dict.footer.follow}</p>
            {social.map((item) => (
              <a key={item.label} className="link link--plain" href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <p className="t-small soft ftr__legal">
          © 2026 {business.name}. {dict.footer.rights} {dict.footer.illustration}
        </p>
      </div>
    </footer>
  );
}
