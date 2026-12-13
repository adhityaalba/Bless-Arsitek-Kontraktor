import { OrderForm } from "@/components/contact/OrderForm";
import { heroSrcSet } from "@/components/hero/heroImages";
import { business } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { waLink } from "@/lib/whatsapp";

/** Satu foto penuh dan satu kartu padat berisi form order. */
export function Contact({ dict }: { dict: Dict }) {
  const c = dict.contact;
  const admins = [
    { label: c.admin1, display: business.whatsappDisplay, href: waLink(dict.wa.general) },
    { label: c.admin2, display: business.whatsappSecondaryDisplay, href: waLink(dict.wa.general, business.whatsappSecondary) },
  ];
  return (
    <section className="ctc" id="kontak" data-field="ink">
      <picture className="ctc__photo">
        <source media="(max-aspect-ratio: 4/5)" srcSet={heroSrcSet("render", "p")} sizes="100vw" />
        <img src="/images/hero/render-l-1600.webp" srcSet={heroSrcSet("render", "l")} sizes="100vw" alt={c.photoAlt} loading="lazy" decoding="async" />
      </picture>
      <div className="wrap ctc__in">
        <div className="ctc__card" data-field="stone" data-reveal>
          <h2 className="t-title">{c.title}</h2>
          <p className="t-body soft">{c.lead}</p>
          <OrderForm labels={c.form} intro={dict.wa.formIntro} outro={dict.wa.formOutro} />
          <div className="ctc__direct">
            <p className="t-small soft">{c.direct}</p>
            <ul>
              {admins.map((admin) => (
                <li key={admin.label}>
                  <span className="t-small soft">{admin.label}</span>
                  {admin.href ? (
                    <a className="link tnum" href={admin.href} target="_blank" rel="noopener noreferrer">
                      {admin.display}
                    </a>
                  ) : (
                    <span className="tnum">{admin.display}</span>
                  )}
                </li>
              ))}
              <li>
                <span className="t-small soft">{c.email}</span>
                <a className="link" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
