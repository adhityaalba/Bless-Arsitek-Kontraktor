import { HeroStage } from "@/components/hero/HeroStage";
import { heroSrcSet } from "@/components/hero/heroImages";
import { ArrowRight } from "@/components/ui/icons";
import { WaButton } from "@/components/ui/WaButton";
import type { Dict } from "@/content/dictionaries";

/**
 * Layar pertama: satu gambar penuh dengan judul besar di kiri bawah.
 * Saat digulir, judul naik dan memudar, sketsa kapur berubah menjadi bangunan,
 * dua keterangan bergantian, dan meteran di kanan bawah menunjukkan tahapnya.
 */
export function Hero({ dict }: { dict: Dict }) {
  const h = dict.hero;
  return (
    <section className="hero" id="top" data-hero data-stage="0">
      <div className="hero__pin">
        <div className="hero__media">
          <picture className="hero__poster">
            <source media="(max-aspect-ratio: 4/5)" srcSet={heroSrcSet("sketch", "p")} sizes="100vw" />
            <img src="/images/hero/sketch-l-1600.webp" srcSet={heroSrcSet("sketch", "l")} sizes="100vw" alt={h.sketchAlt} fetchPriority="high" decoding="async" />
          </picture>
          <HeroStage renderAlt={h.renderAlt} compareLabel={h.compare} />
        </div>
        <div className="hero__ui">
          <div className="hero__scrim hero__scrim--top" aria-hidden />
          <div className="hero__scrim hero__scrim--foot" aria-hidden />
          <div className="wrap hero__intro">
            <h1 className="hero__title">
              {h.title.map((line, i) => (
                <span key={line} className="hero__line" style={{ "--l": i } as React.CSSProperties}>
                  <span>{line}</span>{" "}
                </span>
              ))}
            </h1>
            <p className="t-lead hero__lead">{h.lead}</p>
            <div className="hero__actions">
              <WaButton message={dict.wa.general}>{h.cta}</WaButton>
              <a className="link" href="#karya">
                {h.seeWork}
                <ArrowRight className="arrow" />
              </a>
            </div>
          </div>
          <ol className="wrap hero__captions">
            {h.stages.map((stage, i) => (
              <li key={stage.title} data-index={i + 1}>
                <p className="t-title">{stage.title}</p>
                <p className="t-lead">{stage.body}</p>
              </li>
            ))}
          </ol>
          <div className="hero__steps" aria-hidden="true">
            <i className="hero__meter">
              <b />
            </i>
            {h.steps.map((step) => (
              <span key={step}>{step}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
