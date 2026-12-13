import { heroSrcSet } from "@/components/hero/heroImages";
import type { Dict } from "@/content/dictionaries";

/** Lima masalah yang dicegah di atas kertas: pernyataan penuh lebar, tabel didorong ke kanan. */
export function Compare({ dict }: { dict: Dict }) {
  const c = dict.compare;
  return (
    <section className="sec cmp" data-field="stone">
      <div className="wrap">
        <h2 className="t-head cmp__title" data-reveal>
          {c.title}
        </h2>
        <div className="g12 cmp__body">
          <div className="frame cmp__photo" data-reveal="img">
            <picture>
              <img src="/images/hero/sketch-p-900.webp" srcSet={heroSrcSet("sketch", "p")} sizes="(min-width: 64rem) 24vw, 60vw" alt={c.photoAlt} loading="lazy" decoding="async" />
            </picture>
          </div>
          <table className="cmp__table">
            <thead>
              <tr>
                <th scope="col" className="t-small soft">
                  {c.without}
                </th>
                <th scope="col" className="t-small soft">
                  {c.with}
                </th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((row, i) => (
                <tr key={row.risk} data-reveal style={{ "--i": i } as React.CSSProperties}>
                  <td className="cmp__risk soft">
                    <span>{row.risk}</span>
                  </td>
                  <td>{row.answer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
