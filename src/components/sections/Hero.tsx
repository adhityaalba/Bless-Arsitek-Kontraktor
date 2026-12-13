import Link from "next/link";
import { HeroStage } from "@/components/hero/HeroStage";
import { heroSrcSet } from "@/components/hero/heroImages";
import { ArrowRight } from "@/components/ui/icons";
import { WaButton } from "@/components/ui/WaButton";
import type { Dict, Locale } from "@/content/dictionaries";

export function Hero({ lang, dict }: { lang: Locale; dict: Dict }) {
  const h = dict.hero;
  return (
    <section className="hero" id="top" data-theme="dark" data-hero data-stage="0" data-content="on">
      <div className="hero__pin">
        <div className="hero__media">
          <picture className="hero__poster">
            <source media="(max-aspect-ratio: 4/5)" srcSet={heroSrcSet("sketch", "p")} sizes="100vw" />
            <img src="/images/hero/sketch-l-1600.webp" srcSet={heroSrcSet("sketch", "l")} sizes="100vw" alt={h.sketchAlt} fetchPriority="high" decoding="async" />
          </picture>
          <HeroStage renderAlt={h.renderAlt} compareLabel={h.compare} />
        </div>
        <div className="hero__scrim" aria-hidden />
        <div className="hero__ui">
          <div className="container hero__content">
            <p className="hero__label">
              <span className="sheet__no">{h.sheet}</span>
              {h.label}
            </p>
            <h1 className="h-hero hero__title">{h.title}</h1>
            <p className="lead hero__sub">{h.sub}</p>
            <div className="hero__actions">
              <WaButton message={dict.wa.general}>{h.cta}</WaButton>
              <Link href={`/${lang}/portofolio`} className="btn btn--line">
                {h.secondary}
                <ArrowRight className="btn__icon" />
              </Link>
            </div>
          </div>

          <ol className="container hero__captions">
            {h.stages.map((stage, i) => (
              <li key={stage.name} data-index={i}>
                <p className="h3">{stage.title}</p>
                <p>{stage.body}</p>
                {i === h.stages.length - 1 && (
                  <WaButton message={dict.wa.general} size="sm">
                    {h.cta}
                  </WaButton>
                )}
              </li>
            ))}
          </ol>

          <div className="container hero__ruler" aria-hidden>
            <span className="hero__note">{h.note}</span>
            <div className="hero__track">
              <span className="hero__fill" />
              {h.stages.map((stage, i) => (
                <span key={stage.name} className="hero__tick" data-index={i}>
                  <i>{String(i + 1).padStart(2, "0")}</i>
                  {stage.name}
                </span>
              ))}
            </div>
            <span className="hero__scroll">{h.scroll}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
