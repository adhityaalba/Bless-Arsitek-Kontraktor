"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "@/components/ui/icons";

export type ServiceRow = {
  id: string;
  no: string;
  name: string;
  body: string;
  image: string;
  width: number;
  height: number;
  caption: string;
  href: string | null;
};

/** Daftar layanan seperti indeks lembar gambar; baris aktif menampilkan karya terkait. */
export function ServiceIndex({ rows, askLabel }: { rows: ServiceRow[]; askLabel: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="svc">
      <ol className="svc__list">
        {rows.map((row, i) => {
          const open = i === active;
          return (
            <li key={row.id} className={`svc__row${open ? " is-active" : ""}`} onMouseEnter={() => setActive(i)}>
              <h3>
                <button type="button" className="svc__head" aria-expanded={open} aria-controls={`svc-${row.id}`} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
                  <span className="svc__no">{row.no}</span>
                  <span className="svc__name h3">{row.name}</span>
                  <span className="svc__mark" aria-hidden />
                </button>
              </h3>
              <div className="svc__panel" id={`svc-${row.id}`} inert={!open}>
                <div className="svc__inner">
                  <p className="body">{row.body}</p>
                  <figure className="svc__thumb">
                    <Image src={row.image} alt={row.caption} width={row.width} height={row.height} sizes="(min-width: 64rem) 1px, 92vw" loading="lazy" />
                    <figcaption className="small">{row.caption}</figcaption>
                  </figure>
                  {row.href && (
                    <a className="link" href={row.href} target="_blank" rel="noopener noreferrer">
                      {askLabel}
                      <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="svc__stage" aria-hidden>
        {rows.map((row, i) => (
          <figure key={row.id} className={`svc__shot${i === active ? " is-active" : ""}`}>
            <Image src={row.image} alt="" fill sizes="(min-width: 64rem) 46vw, 1px" loading="lazy" quality={88} />
            <figcaption>
              <span>{row.no}</span>
              {row.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
