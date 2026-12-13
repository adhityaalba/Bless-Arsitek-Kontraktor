"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";

export type GridItem = { slug: string; category: string; categoryLabel: string; title: string; image: string; w: number; h: number; href: string | null };
type Filter = { id: string; label: string; count: number };

/** Ubin ke-1 dari tiap enam adalah ubin besar di desktop; di ponsel tiap ubin ke-1 dari tiga. */
const sizesFor = (i: number) =>
  i % 6 === 0 ? "(min-width: 64rem) 66vw, 100vw" : i % 3 === 0 ? "(min-width: 64rem) 34vw, 100vw" : "(min-width: 64rem) 34vw, 50vw";

export function PortfolioGrid({ items, filters, labels }: { items: GridItem[]; filters: Filter[]; labels: { filter: string; ask: string; empty: string } }) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? items : items.filter((item) => item.category === active);
  return (
    <>
      <div className="pg__filters" role="group" aria-label={labels.filter}>
        {filters.map((f) => (
          <button key={f.id} type="button" className="pg__filter" aria-pressed={f.id === active} onClick={() => setActive(f.id)}>
            {f.label}
            <span className="tnum">{f.count}</span>
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="t-body">{labels.empty}</p>
      ) : (
        <ul className="bento pg__bento" aria-live="polite">
          {shown.map((item, i) => (
            <li key={item.slug} className="tile" data-reveal="tile" style={{ "--i": i % 3 } as React.CSSProperties}>
              <div className="tile__media">
                <Image src={item.image} alt={item.title} fill sizes={sizesFor(i)} quality={88} priority={i < 2} loading={i < 2 ? undefined : "lazy"} />
              </div>
              <div className="tile__cap">
                <p className="tile__name">{item.title}</p>
                {item.href && (
                  <a className="link tile__ask" href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`${labels.ask}: ${item.title}`}>
                    <span>{labels.ask}</span>
                    <ArrowUpRight className="arrow" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
