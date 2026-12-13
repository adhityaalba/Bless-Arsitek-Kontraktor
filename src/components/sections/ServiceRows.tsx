"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";

export type ServiceRow = { id: string; name: string; body: string; href: string | null; image: string; caption: string };

/**
 * Daftar layanan. Di layar lebar satu bingkai foto ditahan di kiri dan berganti
 * mengikuti layanan yang sedang berada di tengah layar; di layar sempit, atau tanpa
 * JavaScript, tiap layanan membawa fotonya sendiri dengan ukuran seragam.
 */
export function ServiceRows({ rows, ask }: { rows: ServiceRow[]; ask: string }) {
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mq = window.matchMedia("(min-width: 64rem)");
    const items = Array.from(list.children) as HTMLElement[];
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!mq.matches) return;
      const mid = window.innerHeight * 0.5;
      let best = 0;
      let distance = Infinity;
      items.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        const d = Math.abs(rect.top + rect.height / 2 - mid);
        if (d < distance) {
          distance = d;
          best = i;
        }
      });
      setActive(best);
    };
    const tick = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const sync = () => {
      setLive(mq.matches);
      tick();
    };
    sync();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
      mq.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="g12 svc__split" data-live={live}>
      <div className="svc__stick">
        <div className="svc__stack">
          {rows.map((row, i) => (
            <div key={row.id} className="svc__slide" data-state={i === active ? "on" : i < active ? "past" : "next"} style={{ zIndex: i }}>
              <Image src={row.image} alt={row.caption} fill sizes="(min-width: 64rem) 42vw, 10vw" quality={88} loading="lazy" />
            </div>
          ))}
        </div>
        <p className="t-small soft svc__caption" aria-live="off">
          {rows[active]?.caption}
        </p>
      </div>
      <ul className="svc__rows" ref={listRef}>
        {rows.map((row, i) => (
          <li key={row.id} className="svc__row" data-on={i === active}>
            <figure className="svc__photo" data-reveal="tile">
              <figcaption className="t-small soft">{row.caption}</figcaption>
              <div className="frame">
                <Image src={row.image} alt={row.caption} fill sizes="(min-width: 64rem) 30vw, 94vw" quality={88} loading="lazy" />
              </div>
            </figure>
            <div className="svc__text">
              <h3 className="t-title" data-reveal>
                {row.name}
              </h3>
              <p className="t-body" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
                {row.body}
              </p>
              {row.href && (
                <a className="link" href={row.href} target="_blank" rel="noopener noreferrer" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
                  {ask}
                  <ArrowUpRight className="arrow" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
