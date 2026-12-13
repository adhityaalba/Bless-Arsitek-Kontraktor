import Image from "next/image";
import { heroSrcSet } from "@/components/hero/heroImages";
import { ArrowUpRight } from "@/components/ui/icons";
import { styleIds, styleImages, styleSizes, type StyleId } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { fillTemplate, waLink } from "@/lib/whatsapp";
import { StyleTrack } from "./StyleTrack";

/** Nada material per gaya dan titik fokus maket di dalam potongan lanskap. */
const look: Record<StyleId, { tone: string; focus: string }> = {
  tropis: { tone: "var(--teak)", focus: "50% 46%" },
  minimalis: { tone: "var(--concrete)", focus: "50% 50%" },
  industrial: { tone: "var(--steel)", focus: "50% 47%" },
  classic: { tone: "var(--lime)", focus: "50% 40%" },
};

/** Empat gaya rumah sebagai kartu yang melintasi satu gambar sketsa yang ditahan. */
export function Styles({ dict }: { dict: Dict }) {
  const s = dict.styles;
  const ground = (
    <picture className="sty__ground">
      <source media="(max-aspect-ratio: 4/5)" srcSet={heroSrcSet("sketch", "p")} sizes="100vw" />
      <img src="/images/hero/sketch-l-1600.webp" srcSet={heroSrcSet("sketch", "l")} sizes="100vw" alt="" loading="lazy" decoding="async" />
    </picture>
  );
  return (
    <section className="sty" id="gaya" data-field="ink">
      <StyleTrack ground={ground}>
        <div className="sty__intro">
          <h2 className="t-head" data-reveal>
            {s.title}
          </h2>
          <p className="t-lead" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            {s.lead}
          </p>
        </div>
        {styleIds.map((id, i) => {
          const item = s.items[id];
          const sizes = styleSizes[id].map(([w, d]) => `${w} × ${d} m`).join(", ");
          const href = waLink(fillTemplate(dict.wa.styleNoSize, { style: item.name }));
          return (
            <article key={id} className="sty__card" data-card data-reveal style={{ "--tone": look[id].tone, "--i": i % 2 } as React.CSSProperties}>
              <div className="sty__inner">
                <div className="frame sty__photo">
                  <Image
                    src={styleImages[id]}
                    alt={fillTemplate(s.alt, { style: item.name })}
                    fill
                    sizes="(min-width: 64rem) 45rem, (min-width: 48rem) 48vw, 94vw"
                    quality={88}
                    loading="lazy"
                    style={{ objectPosition: look[id].focus }}
                  />
                </div>
                <div className="sty__panel">
                  <h3 className="t-title">{item.name}</h3>
                  <div className="sty__desc">
                    <p className="t-body">{item.body}</p>
                    <p className="t-small">{sizes ? `${s.plots}: ${sizes}` : s.twoStorey}</p>
                    {href && (
                      <a className="link" href={href} target="_blank" rel="noopener noreferrer">
                        {s.ask}
                        <ArrowUpRight className="arrow" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </StyleTrack>
    </section>
  );
}
