"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { WaButton } from "@/components/ui/WaButton";
import { fillTemplate } from "@/lib/whatsapp";

export type StyleOption = {
  id: string;
  name: string;
  body: string;
  image: string;
  alt: string;
  sizes: { w: number; d: number }[];
};

type Props = {
  options: StyleOption[];
  labels: { sizes: string; twoStorey: string; width: string; depth: string; ask: string; note: string; select: string };
  messages: { withSize: string; noSize: string };
};

/** Pemilih gaya: maket miring 3D mengikuti kursor, garis dimensi mengikuti ukuran lahan terpilih. */
export function StyleSelector({ options, labels, messages }: Props) {
  const [active, setActive] = useState(0);
  const [sizeIndex, setSizeIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const option = options[active];
  const size = option.sizes[sizeIndex] ?? null;

  // Kemiringan 3D hanya untuk pointer presisi dan bila motion diizinkan.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    const apply = () => {
      raf = 0;
      stage.style.setProperty("--tx", tx.toFixed(3));
      stage.style.setProperty("--ty", ty.toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const select = (index: number, focus = false) => {
    const next = (index + options.length) % options.length;
    setActive(next);
    setSizeIndex(0);
    if (focus) tabsRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      select(active + 1, true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      select(active - 1, true);
    }
  };

  const sizeText = size ? `${size.w} × ${size.d} m` : "";
  const message = size
    ? fillTemplate(messages.withSize, { style: option.name, size: sizeText })
    : fillTemplate(messages.noSize, { style: option.name });

  return (
    <div className="sty">
      <div className="sty__stage" ref={stageRef}>
        <div className="sty__tilt">
          <div className="sty__frame">
            {options.map((o, i) => (
              <Image
                key={o.id}
                src={o.image}
                alt={i === active ? o.alt : ""}
                aria-hidden={i !== active}
                fill
                sizes="(min-width: 64rem) 42vw, 92vw"
                quality={88}
                className={`sty__img${i === active ? " is-active" : ""}`}
                loading="lazy"
              />
            ))}
          </div>
          <div className="sty__dims" aria-hidden>
            <span className="sty__dim sty__dim--w">
              <i />
              <b key={`w-${option.id}-${sizeIndex}`}>{size ? `${size.w} m` : labels.twoStorey}</b>
              <i />
            </span>
            <span className="sty__dim sty__dim--d">
              <i />
              <b key={`d-${option.id}-${sizeIndex}`}>{size ? `${size.d} m` : "↕"}</b>
              <i />
            </span>
            <span className="sty__corner sty__corner--a" />
            <span className="sty__corner sty__corner--b" />
          </div>
        </div>
        <p className="small sty__note">{labels.note}</p>
      </div>

      <div className="sty__panel">
        <div className="sty__tabs" role="tablist" aria-label={labels.select} aria-orientation="vertical" ref={tabsRef} onKeyDown={onKey}>
          {options.map((o, i) => (
            <button
              key={o.id}
              type="button"
              role="tab"
              id={`sty-tab-${o.id}`}
              aria-selected={i === active}
              aria-controls="sty-panel"
              tabIndex={i === active ? 0 : -1}
              className="sty__tab"
              onClick={() => select(i)}
            >
              <span className="sty__tabno">{String(i + 1).padStart(2, "0")}</span>
              <span className="sty__tabname">{o.name}</span>
            </button>
          ))}
        </div>
        <div className="sty__detail" role="tabpanel" id="sty-panel" aria-labelledby={`sty-tab-${option.id}`}>
          <p className="lead" key={option.id}>
            {option.body}
          </p>
          {option.sizes.length > 0 ? (
            <div className="sty__sizes">
              <p className="sty__sizeslabel">{labels.sizes}</p>
              <div className="sty__chips">
                {option.sizes.map((s, i) => (
                  <button key={`${s.w}x${s.d}`} type="button" className="sty__chip" aria-pressed={i === sizeIndex} onClick={() => setSizeIndex(i)}>
                    {s.w} × {s.d} m
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <p className="sty__sizeslabel">{labels.twoStorey}</p>
          )}
          <WaButton message={message}>
            {fillTemplate(labels.ask, { style: option.name })}
            {size ? ` ${sizeText}` : ""}
          </WaButton>
        </div>
      </div>
    </div>
  );
}
