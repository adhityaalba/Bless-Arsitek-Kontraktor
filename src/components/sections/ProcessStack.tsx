"use client";

import { useEffect, useRef, useState } from "react";

type Step = { line: string; body: string };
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
 * Alur kerja ditulis sebagai lima kalimat yang menuruni tangga dari kiri ke kanan.
 * Di layar lebar panggungnya ditahan: tiap potong gulir menyalakan satu kalimat dan
 * menambah satu tahap pada rumah isometrik (lahan → patok ukur → rangka gambar →
 * dinding → atap dan lampu). Bila panggung tidak muat di layar, atau motion dikurangi,
 * tidak ada yang ditahan dan model mengikuti kalimat yang masuk layar.
 */
export function ProcessStack({ steps, modelAlt, children }: { steps: Step[]; modelAlt: string; children?: React.ReactNode }) {
  const [active, setActive] = useState(steps.length);
  const [pinned, setPinned] = useState(false);
  const runRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = runRef.current;
    const root = rootRef.current;
    if (!run || !root) return;
    const mq = window.matchMedia("(min-width: 64rem) and (prefers-reduced-motion: no-preference)");
    const count = steps.length;
    let raf = 0;
    let pin = false;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      if (pin) {
        const rect = run.getBoundingClientRect();
        const travel = rect.height - root.offsetHeight;
        const top = parseFloat(getComputedStyle(root).top) || 0;
        const progress = travel > 0 ? (top - rect.top) / travel : 1;
        setActive(Math.min(count, Math.max(1, Math.floor(progress * count) + 1)));
        return;
      }
      // Tidak ditahan: tiap kalimat yang masuk layar menambah satu tahap pada model.
      let passed = 0;
      root.querySelectorAll<HTMLElement>(".prc__lines > li").forEach((li) => {
        if (li.getBoundingClientRect().top < vh * 0.72) passed += 1;
      });
      setActive(Math.min(count, Math.max(1, passed)));
    };
    const tick = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const layout = () => {
      // Coba mode ditahan lebih dulu, lalu batalkan bila isinya tidak muat di panggung.
      run.dataset.pinned = String(mq.matches);
      run.style.height = "";
      const lines = root.querySelector<HTMLElement>(".prc__lines");
      const cta = root.querySelector<HTMLElement>(".prc__cta");
      const need = (lines?.offsetHeight ?? 0) + (cta ? cta.offsetHeight + (parseFloat(getComputedStyle(cta).marginTop) || 0) : 0);
      pin = mq.matches && need <= root.clientHeight - 16;
      run.dataset.pinned = String(pin);
      if (pin) run.style.height = `${root.offsetHeight + window.innerHeight * 0.42 * count}px`;
      setPinned(pin);
      tick();
    };

    layout();
    document.fonts?.ready.then(layout).catch(() => {});
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", layout);
    mq.addEventListener("change", layout);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", layout);
      mq.removeEventListener("change", layout);
    };
  }, [steps.length]);

  return (
    <div className="prc__run" ref={runRef}>
    <div className="prc__stack" ref={rootRef}>
      <div className="prc__model">
        <div className="iso" data-step={active} role="img" aria-label={modelAlt}>
          <div className="iso__world">
            <div className="iso__ground" />
            <svg className="iso__plot" viewBox="0 0 120 150" aria-hidden>
              <rect x="1" y="1" width="118" height="148" className="iso__plotline" />
              <path className="iso__survey" d="M0 0 120 150M120 0 0 150" />
            </svg>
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
      </div>
      <ol className="prc__lines">
        {steps.map((step, i) => {
          const Line = i === 0 ? "h2" : "h3";
          return (
            <li key={step.line} style={{ "--s": i } as React.CSSProperties} data-state={!pinned || i + 1 === active ? "on" : i + 1 < active ? "past" : "next"}>
              <Line className="t-head" data-reveal>
                {step.line}
              </Line>
              <p className="t-body soft" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
                {step.body}
              </p>
            </li>
          );
        })}
      </ol>
      {children}
    </div>
    </div>
  );
}
