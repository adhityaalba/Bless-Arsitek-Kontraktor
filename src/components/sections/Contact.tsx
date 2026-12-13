import { MapEmbed } from "@/components/contact/MapEmbed";
import { OrderForm } from "@/components/contact/OrderForm";
import { ArrowUpRight } from "@/components/ui/icons";
import { SheetLabel } from "@/components/ui/SheetLabel";
import { business } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { waLink } from "@/lib/whatsapp";

export function Contact({ dict }: { dict: Dict }) {
  const c = dict.contact;
  const a = business.address;
  const admin1 = waLink(dict.wa.general);
  const admin2 = waLink(dict.wa.general, business.whatsappSecondary);
  return (
    <section className="section section--grid" data-theme="dark" id="kontak">
      <div className="container">
        <SheetLabel no={c.sheet}>{c.label}</SheetLabel>
        <div className="ct__grid">
          <div className="ct__main">
            <h2 className="h2" data-reveal>
              {c.title}
            </h2>
            <p className="lead" data-reveal>
              {c.lead}
            </p>
            <OrderForm labels={c.form} intro={dict.wa.formIntro} outro={dict.wa.formOutro} />
          </div>
          <aside className="ct__side" aria-label={c.direct}>
            <h3 className="ct__sidehead">{c.direct}</h3>
            <dl className="ct__list">
              <div>
                <dt>WhatsApp · {c.admin1}</dt>
                <dd>{admin1 ? <a href={admin1} target="_blank" rel="noopener noreferrer">{business.whatsappDisplay}</a> : business.whatsappDisplay}</dd>
              </div>
              <div>
                <dt>WhatsApp · {c.admin2}</dt>
                <dd>{admin2 ? <a href={admin2} target="_blank" rel="noopener noreferrer">{business.whatsappSecondaryDisplay}</a> : business.whatsappSecondaryDisplay}</dd>
              </div>
              <div>
                <dt>{c.email}</dt>
                <dd>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </dd>
              </div>
              <div>
                <dt>{c.office}</dt>
                <dd>
                  <address>
                    {a.street}, {a.area}
                    <br />
                    {a.city}, {a.region} {a.postalCode}
                  </address>
                  <a className="link" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
                    {c.maps}
                    <ArrowUpRight />
                  </a>
                </dd>
              </div>
            </dl>
            <p className="small">
              {c.hours} {c.area}
            </p>
            <MapEmbed src={business.mapsEmbed} title={c.mapTitle} label={c.loadMap} />
          </aside>
        </div>
      </div>
    </section>
  );
}
