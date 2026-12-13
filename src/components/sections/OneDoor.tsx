import { SheetLabel } from "@/components/ui/SheetLabel";
import type { Dict } from "@/content/dictionaries";

/** Diagram dua jalur (arsitek, kontraktor) yang menyatu menjadi satu jalur kerja. */
function Diagram({ dict }: { dict: Dict }) {
  const t = dict.oneDoor.tracks;
  const stops = [200, 262, 324, 392];
  return (
    <svg className="door__svg" viewBox="0 0 420 250" role="img" aria-label={dict.oneDoor.diagramAlt} data-draw-scope>
      <text x="0" y="52" className="door__text">{t.architect}</text>
      <text x="0" y="218" className="door__text">{t.contractor}</text>
      <path className="door__line" data-draw d="M0 66 H52 C104 66 98 128 150 128" />
      <path className="door__line" data-draw d="M0 190 H52 C104 190 98 128 150 128" />
      <path className="door__line door__line--gold" data-draw data-draw-start="top 62%" data-draw-end="top 18%" d="M150 128 H420" />
      <rect className="door__gate" x="138" y="100" width="24" height="56" />
      <circle className="door__knob" cx="156" cy="130" r="1.6" />
      <text x="138" y="66" className="door__text door__text--gold">{t.team}</text>
      {dict.oneDoor.milestones.map((label, i) => {
        const up = i % 2 === 1;
        const last = i === stops.length - 1;
        return (
          <g key={label}>
            <path className="door__tick" d={`M${stops[i]} ${up ? 116 : 128} v12`} />
            <text x={last ? 420 : stops[i]} y={up ? 106 : 160} textAnchor={last ? "end" : "middle"} className="door__text door__text--small">
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function OneDoor({ dict }: { dict: Dict }) {
  const d = dict.oneDoor;
  return (
    <section className="section section--grid door" data-theme="dark" id="satu-pintu">
      <div className="container">
        <SheetLabel no={d.sheet}>{d.label}</SheetLabel>
        <div className="door__grid">
          <div>
            <h2 className="h2" data-reveal>
              {d.title}
            </h2>
            <p className="lead door__lead" data-reveal style={{ "--reveal-delay": "0.08s" } as React.CSSProperties}>
              {d.body}
            </p>
          </div>
          <div className="door__figure" data-reveal>
            <Diagram dict={dict} />
          </div>
        </div>
        <ul className="door__points">
          {d.points.map((point, i) => (
            <li key={point.title} data-reveal style={{ "--reveal-delay": `${i * 0.08}s` } as React.CSSProperties}>
              <span className="door__index">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="h3">{point.title}</h3>
              <p className="body">{point.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
