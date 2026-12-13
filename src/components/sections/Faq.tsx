import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/icons";
import { WaButton } from "@/components/ui/WaButton";
import { business, styleImages } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { projectImage } from "@/content/portfolio";

/** Pertanyaan di kiri, foto tinggi di kanan dengan satu foto persegi menumpang di sudutnya. */
export function Faq({ dict }: { dict: Dict }) {
  const f = dict.faq;
  return (
    <section className="faq" id="faq" data-field="tone">
      <div className="wrap g12">
        <div className="faq__text">
          <h2 className="t-title" data-reveal>
            {f.title}
          </h2>
          <ul className="faq__facts" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            {f.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <div className="faq__list">
            {f.items.map((item, i) => (
              <details key={item.q} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <summary className="t-lead">
                  <span>{item.q}</span>
                  <i aria-hidden />
                </summary>
                <p className="t-body soft">{item.a}</p>
              </details>
            ))}
          </div>
          <div className="faq__actions" data-reveal>
            <WaButton message={dict.wa.general}>{f.cta}</WaButton>
            <a className="link" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
              {f.maps}
              <ArrowUpRight className="arrow" />
            </a>
          </div>
        </div>
        <div className="faq__media">
          <div className="frame faq__tall" data-reveal="img">
            <Image src={styleImages.minimalis} alt={f.tallAlt} fill sizes="(min-width: 64rem) 50vw, 100vw" quality={88} loading="lazy" data-parallax="3" />
          </div>
          <div className="frame faq__square" data-reveal="img" style={{ "--i": 2 } as React.CSSProperties}>
            <Image src={projectImage("interior-ruang-makan")} alt={f.squareAlt} fill sizes="(min-width: 64rem) 17vw, 38vw" quality={88} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
