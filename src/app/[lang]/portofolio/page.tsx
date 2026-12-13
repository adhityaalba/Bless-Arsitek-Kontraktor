import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MotionLayer } from "@/components/motion/MotionLayer";
import { PortfolioGrid, type GridItem } from "@/components/portfolio/PortfolioGrid";
import { VideoLite } from "@/components/portfolio/VideoLite";
import { FloatingWa } from "@/components/sections/FloatingWa";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { ArrowUpRight } from "@/components/ui/icons";
import { SheetLabel } from "@/components/ui/SheetLabel";
import { WaButton } from "@/components/ui/WaButton";
import { business } from "@/content/business";
import { getDictionary, hasLocale } from "@/content/dictionaries";
import { categories, projectImage, projects, videos } from "@/content/portfolio";
import { projectTitle } from "@/lib/projects";
import { fillTemplate, waLink } from "@/lib/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[lang]/portofolio">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.meta.portfolioTitle,
    description: dict.meta.portfolioDescription,
    alternates: {
      canonical: `/${lang}/portofolio`,
      languages: { id: "/id/portofolio", en: "/en/portofolio", "x-default": "/id/portofolio" },
    },
    openGraph: { title: dict.meta.portfolioTitle, description: dict.meta.portfolioDescription, url: `/${lang}/portofolio` },
  };
}

export default async function PortfolioPage({ params }: PageProps<"/[lang]/portofolio">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const p = dict.portfolio;

  const items: GridItem[] = projects.map((project) => {
    const title = projectTitle(dict, project);
    return {
      slug: project.slug,
      category: project.category,
      categoryLabel: p.categories[project.category],
      title,
      image: projectImage(project.slug),
      w: project.w,
      h: project.h,
      href: waLink(fillTemplate(dict.wa.project, { project: title })),
    };
  });
  const filters = [
    { id: "all", label: p.all, count: items.length },
    ...categories.map((c) => ({ id: c, label: p.categories[c], count: items.filter((i) => i.category === c).length })),
  ];

  return (
    <>
      <a href="#main" className="skip-link">
        {dict.nav.skip}
      </a>
      <Header lang={lang} dict={dict} />
      <main id="main">
        <section className="section pg" data-theme="paper">
          <div className="container">
            <SheetLabel no="P-01">{p.label}</SheetLabel>
            <div className="section-head">
              <h1 className="h2">{p.pageTitle}</h1>
              <p className="lead">{p.pageLead}</p>
            </div>
            <PortfolioGrid items={items} filters={filters} labels={{ filter: p.filter, ask: p.ask, empty: p.empty }} />
          </div>
        </section>
        <section className="section section--grid" data-theme="dark" id="video">
          <div className="container">
            <SheetLabel no="P-02">{p.videosTitle}</SheetLabel>
            <div className="section-head">
              <h2 className="h2" data-reveal>
                {p.videosTitle}
              </h2>
              <p className="lead" data-reveal>
                {p.videosLead}
              </p>
            </div>
            <div className="vid__grid">
              {videos.map((v) => (
                <VideoLite key={v.id} id={v.id} title={v.title} playLabel={fillTemplate(p.play, { title: v.title })} />
              ))}
            </div>
            <div className="pg__end">
              <a className="link" href={business.social.youtube} target="_blank" rel="noopener noreferrer">
                {p.channel}
                <ArrowUpRight />
              </a>
              <WaButton message={dict.wa.general}>{dict.hero.cta}</WaButton>
              <Link href={`/${lang}`} className="btn btn--line">
                {p.back}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} dict={dict} />
      <FloatingWa message={dict.wa.general} label={dict.wa.label} text={dict.wa.floating} />
      <MotionLayer />
    </>
  );
}
