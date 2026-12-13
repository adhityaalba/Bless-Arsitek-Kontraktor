"use client";

import { useEffect, useRef, useState } from "react";

type Step = { name: string; body: string; tag: string };
type BoxProps = { x: number; y: number; w: number; d: number; h: number; z?: number; kind?: string; delay?: number; drop?: number; children?: React.ReactNode; left?: React.ReactNode };

/** Balok isometrik dari tiga bidang CSS 3D (atas, depan, kiri). Satuan = meter denah. */
function Box({ x, y, w, d, h, z = 0, kind = "wall", delay = 0, drop = 0, children, left }: BoxProps) {
  const style = { "--x": x, "--y": y, "--w": w, "--d": d, "--h": h, "--z": z, "--delay": `${delay}s`, "--drop": drop } as React.CSSProperties;
  return (
    <div className={`iso__box iso__box--${kind}`} style={style}>
      <div className="iso__face iso__face--top" />
      <div className="iso__face iso__face--front">{children}</div>
      <div className="iso__face iso__face--left">{left}</div>
    </div>
  );
}

/**
 * Alur kerja lima tahap. Model rumah isometrik tersusun mengikuti tahap yang sedang dibaca:
 * lahan → patok ukur → rangka gambar → dinding → atap dan lampu.
 */
export function ProcessStack({ steps, stepLabel, modelAlt }: { steps: Step[]; stepLabel: string; modelAlt: string }) {
  const [active, setActive] = useState(steps.length - 1);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []) as HTMLElement[];
    if (!items.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      // Layar sempit: model menempel di separuh atas, jadi garis baca turun ke bawahnya.
      { rootMargin: window.matchMedia("(min-width: 64rem)").matches ? "-52% 0px -46% 0px" : "-72% 0px -26% 0px" },
    );
    items.forEach((el) => io.observe(el));
    // Sebelum section tercapai, model mulai dari tahap pertama.
    const first = items[0].getBoundingClientRect();
    if (first.top > window.innerHeight * 0.7) setActive(0);
    return () => io.disconnect();
  }, []);

  return (
    <div className="proc">
      <div className="proc__model">
        <div className="iso" data-step={active + 1} role="img" aria-label={modelAlt}>
          <div className="iso__world">
            <div className="iso__ground" />
            <svg className="iso__plot" viewBox="0 0 120 150" aria-hidden>
              <rect x="0.75" y="0.75" width="118.5" height="148.5" className="iso__plotline" />
              <path className="iso__survey" d="M0 0 120 150M120 0 0 150" />
              <circle className="iso__survey" cx="60" cy="75" r="7" />
            </svg>
            <span className="iso__dim iso__dim--w">12 m</span>
            <span className="iso__dim iso__dim--d">15 m</span>
            {/* Patok ukur */}
            <Box kind="stake" x={3.85} y={2.35} w={0.3} d={0.3} h={1.3} />
            <Box kind="stake" x={15.85} y={2.35} w={0.3} d={0.3} h={1.3} delay={0.08} />
            <Box kind="stake" x={3.85} y={17.35} w={0.3} d={0.3} h={1.3} delay={0.16} />
            <Box kind="stake" x={15.85} y={17.35} w={0.3} d={0.3} h={1.3} delay={0.24} />
            {/* Rumah */}
            <Box kind="slab" x={5} y={4.5} w={10} d={11} h={0.35} />
            <Box x={7.5} y={4.5} w={7.5} d={9} h={3} z={0.35} delay={0.12} left={<i className="iso__win" style={{ left: "22%", width: "46%", top: "58%", height: "26%" }} />}>
              <i className="iso__win" style={{ left: "8%", width: "22%", top: "22%", height: "78%" }} />
              <i className="iso__win" style={{ left: "40%", width: "52%", top: "22%", height: "46%" }} />
            </Box>
            <Box kind="post" x={5} y={13.15} w={0.3} d={0.3} h={2.7} z={0.35} delay={0.2} />
            <Box kind="roof" x={5} y={7} w={2.5} d={6.5} h={0.22} z={3.05} delay={0.3} drop={2} />
            <Box x={8.5} y={4.5} w={6.5} d={6} h={2.7} z={3.35} delay={0.28} left={<i className="iso__win" style={{ left: "24%", width: "50%", top: "18%", height: "34%" }} />}>
              <i className="iso__win" style={{ left: "14%", width: "72%", top: "20%", height: "58%" }} />
            </Box>
            <Box kind="roof" x={7.7} y={3.9} w={8.1} d={7.4} h={0.26} z={6.05} delay={0.42} drop={3} />
          </div>
        </div>
        <p className="proc__tag" aria-hidden>
          <span>{String(active + 1).padStart(2, "0")}</span>
          {steps[active].tag}
        </p>
      </div>
      <ol className="proc__steps" ref={listRef}>
        {steps.map((step, i) => (
          <li key={step.name} data-index={i} className={i === active ? "is-active" : undefined}>
            <span className="proc__no">
              {stepLabel} {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="h3">{step.name}</h3>
            <p className="body">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
