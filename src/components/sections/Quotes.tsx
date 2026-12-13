import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/icons";
import { business } from "@/content/business";
import { formatNumber, type Dict, type Locale } from "@/content/dictionaries";
import { projectBySlug, projectImage } from "@/content/portfolio";
import { projectTitle } from "@/lib/projects";
import { fillTemplate } from "@/lib/whatsapp";

/** Kata klien: tiga kutipan asli, lalu angka Google Maps dan Instagram beserta tanggal ceknya. */
export function Quotes({ lang, dict }: { lang: Locale; dict: Dict }) {
  const q = dict.quotes;
  const [main, ...rest] = q.items;
  const project = projectBySlug("interior-ruang-keluarga");
  const rating = fillTemplate(q.rating, {
    rating: formatNumber(lang, business.rating.value, { minimumFractionDigits: 1 }),
    count: String(business.rating.count),
  });
  const followers = fillTemplate(q.followers, {
    count: formatNumber(lang, business.instagram.followers, { notation: "compact", maximumFractionDigits: 1 }),
  });
  return (
    <section className="sec qts" data-field="tone">
      <div className="wrap g12">
        <div className="qts__head">
          <h2 className="t-title" data-reveal>
            {q.title}
          </h2>
          <figure className="qts__photo" data-reveal="img" style={{ "--i": 1 } as React.CSSProperties}>
            <div className="frame">
              <Image src={projectImage(project.slug)} alt={projectTitle(dict, project)} fill sizes="(min-width: 64rem) 25vw, 60vw" quality={88} loading="lazy" style={{ objectPosition: "50% 50%" }} />
            </div>
            <figcaption className="t-small soft">{projectTitle(dict, project)}</figcaption>
          </figure>
        </div>
        <figure className="qts__main" data-reveal>
          <blockquote className="t-lead">“{main.text}”</blockquote>
          <figcaption>
            {main.name}
            <span className="soft">{main.source}</span>
          </figcaption>
        </figure>
        {rest.map((item, i) => (
          <figure key={item.name} className="qts__item" data-reveal style={{ "--i": i + 1 } as React.CSSProperties}>
            <blockquote className="t-body">“{item.text}”</blockquote>
            <figcaption>
              {item.name}
              <span className="soft">{item.source}</span>
            </figcaption>
          </figure>
        ))}
        <div className="qts__facts" data-reveal>
          <p className="tnum">
            {rating}
            <a className="link" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
              {q.mapsCta}
              <ArrowUpRight className="arrow" />
            </a>
          </p>
          <p className="tnum">
            {followers}
            <a className="link" href={business.social.instagram} target="_blank" rel="noopener noreferrer">
              {q.igCta}
              <ArrowUpRight className="arrow" />
            </a>
          </p>
          <p className="t-small soft qts__checked">{q.checked}</p>
        </div>
      </div>
    </section>
  );
}
