import { ArrowUpRight } from "@/components/ui/icons";
import { SheetLabel } from "@/components/ui/SheetLabel";
import { business } from "@/content/business";
import { formatNumber, type Dict, type Locale } from "@/content/dictionaries";
import { fillTemplate } from "@/lib/whatsapp";

export function Proof({ lang, dict }: { lang: Locale; dict: Dict }) {
  const p = dict.proof;
  const rating = formatNumber(lang, business.rating.value, { minimumFractionDigits: 1 });
  const [lead, ...rest] = p.quotes;
  return (
    <section className="section" data-theme="paper" id="testimoni">
      <div className="container">
        <SheetLabel no={p.sheet}>{p.label}</SheetLabel>
        <div className="prf__top">
          <h2 className="h2" data-reveal>
            {fillTemplate(p.title, { rating, count: String(business.rating.count) })}
          </h2>
          <dl className="prf__stats" data-reveal>
            <div>
              <dt>{p.stats.followers}</dt>
              <dd>{formatNumber(lang, business.instagram.followers, { notation: "compact", maximumFractionDigits: 1 })}</dd>
            </div>
            <div>
              <dt>{p.stats.posts}</dt>
              <dd>{formatNumber(lang, business.instagram.posts)}</dd>
            </div>
          </dl>
        </div>
        <div className="prf__quotes">
          <figure className="prf__lead" data-reveal>
            <blockquote>
              <p>{lead.text}</p>
            </blockquote>
            <figcaption>
              <b>{lead.name}</b>
              <span>{lead.source}</span>
            </figcaption>
          </figure>
          <div className="prf__side">
            {rest.map((quote, i) => (
              <figure key={quote.name} data-reveal style={{ "--reveal-delay": `${(i + 1) * 0.08}s` } as React.CSSProperties}>
                <blockquote>
                  <p>{quote.text}</p>
                </blockquote>
                <figcaption>
                  <b>{quote.name}</b>
                  <span>{quote.source}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="prf__foot">
          <p className="small">
            {p.checked} {p.quoteNote}
          </p>
          <div className="prf__links">
            <a className="link" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
              {p.mapsCta}
              <ArrowUpRight />
            </a>
            <a className="link" href={business.social.instagram} target="_blank" rel="noopener noreferrer">
              {p.igCta}
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
