import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { GuestHouse } from "@/components/work/GuestHouse";
import type { Dict, Locale } from "@/content/dictionaries";
import { projectBySlug, projectImage } from "@/content/portfolio";
import { projectTitle } from "@/lib/projects";
import { fillTemplate, waLink } from "@/lib/whatsapp";

/** Enam karya dalam satu bento: xl = ubin utama, m = dua ubin di sisinya, s = baris tiga. */
const bento = [
  { slug: "rumah-mr-dewangga", size: "xl", focus: "50% 50%" },
  { slug: "interior-kamar-mandi", size: "m", focus: "30% 50%" },
  { slug: "rumah-mr-herdian", size: "m", focus: "55% 50%" },
  { slug: "rumah-mr-yayang", size: "s", focus: "50% 50%" },
  { slug: "rumah-mr-bayu", size: "s", focus: "50% 50%" },
  { slug: "komersial-bengkel-mobil", size: "s", focus: "50% 50%" },
] as const;

const sizes = {
  xl: "(min-width: 64rem) 58vw, 100vw",
  m: "(min-width: 64rem) 42vw, 50vw",
  s: "(min-width: 64rem) 34vw, (min-width: 48rem) 34vw, 100vw",
} as const;

export function Work({ lang, dict }: { lang: Locale; dict: Dict }) {
  const w = dict.work;
  return (
    <section className="sec wrk" id="karya" data-field="stone">
      <div className="wrap">
        <h2 className="t-head wrk__title" data-reveal>
          {w.title}
        </h2>
        <ul className="bento wrk__bento">
          {bento.map((entry, i) => {
            const project = projectBySlug(entry.slug);
            const title = projectTitle(dict, project);
            const href = waLink(fillTemplate(dict.wa.project, { project: title }));
            return (
              <li key={entry.slug} className="tile" data-size={entry.size} data-reveal="tile" style={{ "--i": i % 3 } as React.CSSProperties}>
                <div className="tile__media">
                  <Image
                    src={projectImage(entry.slug)}
                    alt={title}
                    fill
                    sizes={sizes[entry.size]}
                    quality={88}
                    loading="lazy"
                    style={{ objectPosition: entry.focus }}
                    data-parallax={entry.size === "s" ? "3" : "5"}
                  />
                </div>
                <div className="tile__cap">
                  <p className="tile__name">
                    {title}
                    <span className="t-small soft">{dict.portfolio.categories[project.category]}</span>
                  </p>
                  {href && (
                    <a className="link t-small tile__ask" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${w.ask}: ${title}`}>
                      <span>{w.ask}</span>
                      <ArrowUpRight className="arrow" />
                    </a>
                  )}
                </div>
              </li>
            );
          })}
          <li className="tile tile--text" data-size="note" data-field="ink" data-reveal="tile">
            <p className="t-lead">{w.remark}</p>
            <Link href={`/${lang}/portofolio`} className="link">
              {dict.names.cta}
              <ArrowRight className="arrow" />
            </Link>
          </li>
          <GuestHouse
            labels={w.guest}
            messages={{ general: dict.wa.general, withSize: dict.wa.guest, noSize: dict.wa.guestNoSize }}
          />
        </ul>
      </div>
    </section>
  );
}
