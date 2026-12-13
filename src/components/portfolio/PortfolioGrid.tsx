"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";

export type GridItem = { slug: string; category: string; categoryLabel: string; title: string; image: string; w: number; h: number; href: string | null };
type Filter = { id: string; label: string; count: number };

export function PortfolioGrid({ items, filters, labels }: { items: GridItem[]; filters: Filter[]; labels: { filter: string; ask: string; empty: string } }) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? items : items.filter((item) => item.category === active);
  return (
    <>
      <div className="pg__filters" role="group" aria-label={labels.filter}>
        {filters.map((f) => (
          <button key={f.id} type="button" className="pg__filter" aria-pressed={f.id === active} onClick={() => setActive(f.id)}>
            {f.label}
            <span>{f.count}</span>
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="body">{labels.empty}</p>
      ) : (
        <ul className="pg__grid" aria-live="polite">
          {shown.map((item, i) => (
            <li key={item.slug} className="pg__item">
              <figure>
                <div className="pg__media" style={{ aspectRatio: `${item.w} / ${item.h}` }}>
                  <Image src={item.image} alt={item.title} fill sizes="(min-width: 64rem) 42vw, (min-width: 40rem) 46vw, 92vw" quality={88} priority={i < 2} loading={i < 2 ? undefined : "lazy"} />
                </div>
                <figcaption>
                  <span className="pg__title">{item.title}</span>
                  <span className="pg__cat">{item.categoryLabel}</span>
                  {item.href && (
                    <a className="link pg__ask" href={item.href} target="_blank" rel="noopener noreferrer">
                      {labels.ask}
                      <ArrowUpRight />
                    </a>
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
