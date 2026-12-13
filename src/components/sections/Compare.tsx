import { SheetLabel } from "@/components/ui/SheetLabel";
import type { Dict } from "@/content/dictionaries";

export function Compare({ dict }: { dict: Dict }) {
  const c = dict.compare;
  return (
    <section className="section cmp" data-theme="paper" id="sebelum-membangun">
      <div className="container">
        <SheetLabel no={c.sheet}>{c.label}</SheetLabel>
        <div className="section-head">
          <h2 className="h2" data-reveal>
            {c.title}
          </h2>
          <p className="lead" data-reveal>
            {c.lead}
          </p>
        </div>
        <div className="cmp__table" role="table" aria-label={c.label}>
          <div className="cmp__row cmp__row--head" role="row">
            <span role="columnheader" className="cmp__col cmp__col--risk">
              {c.without}
            </span>
            <span role="columnheader" className="cmp__col cmp__col--answer">
              {c.with}
            </span>
          </div>
          {c.rows.map((row, i) => (
            <div className="cmp__row" role="row" key={row.risk} data-reveal style={{ "--reveal-delay": `${i * 0.05}s` } as React.CSSProperties}>
              <p role="cell" className="cmp__col cmp__col--risk">
                <span className="cmp__no">R{i + 1}</span>
                <span className="cmp__risk">{row.risk}</span>
              </p>
              <p role="cell" className="cmp__col cmp__col--answer">
                <svg className="cmp__check" viewBox="0 0 24 24" aria-hidden>
                  <path d="M4 12.5 9.5 18 20 6" />
                </svg>
                {row.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
