import Image from "next/image";
import { business } from "@/content/business";
import { formatNumber, type Dict, type Locale } from "@/content/dictionaries";
import { projectImage } from "@/content/portfolio";
import { fillTemplate } from "@/lib/whatsapp";

/** Satu tim, satu pintu: foto lapangan, ubin warna berisi denah dengan satu pintu, empat fakta. */
export function About({ lang, dict }: { lang: Locale; dict: Dict }) {
  const a = dict.about;
  const values = {
    rating: formatNumber(lang, business.rating.value, { minimumFractionDigits: 1 }),
    count: String(business.rating.count),
  };
  return (
    <section className="sec abt" id="tentang" data-field="stone">
      <div className="wrap">
        <div className="g12">
          <h2 className="t-head abt__title" data-reveal>
            {a.title}
          </h2>
          <p className="t-lead abt__lead" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            {a.lead}
          </p>
        </div>
        <div className="bento abt__bento">
          <figure className="tile abt__photo" data-reveal="tile">
            <div className="tile__media">
              <Image src={projectImage("progres-rumah-mr-wo")} alt={a.photoAlt} fill sizes="(min-width: 64rem) 66vw, 100vw" quality={88} data-parallax="5" />
            </div>
            <figcaption className="tile__cap">
              <span className="tile__name">{a.photoCaption}</span>
            </figcaption>
          </figure>
          <div className="tile abt__tile" data-field="gold" data-reveal="tile" style={{ "--i": 1 } as React.CSSProperties}>
            <svg viewBox="0 0 200 150" role="img" aria-label={a.tileAlt}>
              <path className="abt__plan" d="M24 32h92V16h60v74h-26v42H24z" />
              <path className="abt__walls" d="M84 32v46M24 78h60M116 58h60M116 90v42" />
              <rect className="abt__gap" x="54" y="128" width="22" height="8" />
              <circle className="abt__door" cx="65" cy="132" r="7" />
            </svg>
          </div>
          <p className="tile tile--text abt__note" data-field="ink" data-reveal="tile" style={{ "--i": 2 } as React.CSSProperties}>
            {a.note}
          </p>
        </div>
        <dl className="abt__facts" data-field="tone">
          {a.facts.map((fact, i) => (
            <div key={fact.label} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <dt className="t-small soft">{fact.label}</dt>
              <dd>{fillTemplate(fact.value, values)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
