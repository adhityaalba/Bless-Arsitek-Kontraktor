import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import { SheetLabel } from "@/components/ui/SheetLabel";
import type { Dict, Locale } from "@/content/dictionaries";
import { featuredSlugs, projectBySlug, projectImage, projects } from "@/content/portfolio";
import { projectTitle } from "@/lib/projects";
import { fillTemplate } from "@/lib/whatsapp";

export function PortfolioPreview({ lang, dict }: { lang: Locale; dict: Dict }) {
  const p = dict.portfolio;
  const featured = featuredSlugs.map(projectBySlug);
  return (
    <section className="section" data-theme="paper" id="portofolio">
      <div className="container">
        <SheetLabel no={p.sheet}>{p.label}</SheetLabel>
        <div className="section-head pf__head">
          <h2 className="h2" data-reveal>
            {p.title}
          </h2>
          <p className="lead" data-reveal>
            {fillTemplate(p.lead, { count: String(projects.length) })}
          </p>
        </div>
        <ul className="pf__grid">
          {featured.map((project, i) => (
            <li key={project.slug} className={`pf__item pf__item--${i + 1}`}>
              <figure>
                <div className="pf__media" data-reveal="mask">
                  <Image
                    src={projectImage(project.slug)}
                    alt={projectTitle(dict, project)}
                    fill
                    sizes="(min-width: 64rem) 58vw, (min-width: 40rem) 50vw, 92vw"
                    quality={88}
                    data-parallax="5"
                  />
                </div>
                <figcaption>
                  <span className="pf__no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pf__title">{projectTitle(dict, project)}</span>
                  <span className="pf__cat">{p.categories[project.category]}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="pf__more" data-reveal>
          <Link href={`/${lang}/portofolio`} className="btn btn--line">
            {p.cta}
            <ArrowRight className="btn__icon" />
          </Link>
        </div>
      </div>
    </section>
  );
}
