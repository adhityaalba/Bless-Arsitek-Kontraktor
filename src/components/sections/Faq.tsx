import { SheetLabel } from "@/components/ui/SheetLabel";
import type { Dict } from "@/content/dictionaries";

export function Faq({ dict }: { dict: Dict }) {
  const f = dict.faq;
  return (
    <section className="section faq" data-theme="paper" id="faq">
      <div className="container">
        <SheetLabel no={f.sheet}>{f.label}</SheetLabel>
        <div className="faq__grid">
          <h2 className="h2" data-reveal>
            {f.title}
          </h2>
          <div className="faq__list">
            {f.items.map((item, i) => (
              <details key={item.q} name="faq" open={i === 0} data-reveal style={{ "--reveal-delay": `${i * 0.05}s` } as React.CSSProperties}>
                <summary>
                  <span className="h3">{item.q}</span>
                  <span className="faq__mark" aria-hidden />
                </summary>
                <p className="body">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
