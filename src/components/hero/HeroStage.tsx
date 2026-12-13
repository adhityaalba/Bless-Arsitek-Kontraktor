"use client";

import { useEffect, useRef, useState } from "react";
import type { HeroScene, HeroTextureSet } from "./heroScene";
import { heroSrcSet } from "./heroImages";

type Mode = "pending" | "webgl" | "flat" | "compare";
type Props = { renderAlt: string; compareLabel: string };

const LANDSCAPE = [1600, 2560, 3840] as const;
const PORTRAIT = [900, 1440, 2160] as const;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Pilih set tekstur sesuai orientasi dan kerapatan layar agar tetap tajam tanpa boros memori. */
function pickSet(width: number, height: number, dpr: number, lowPower: boolean): HeroTextureSet {
  const portrait = width / height < 0.8;
  const widths = portrait ? PORTRAIT : LANDSCAPE;
  const aspect = portrait ? 9 / 16 : 16 / 9;
  const needed = Math.max(width, height * aspect) * dpr;
  let index = widths.findIndex((w) => w >= needed * 0.92);
  if (index < 0) index = widths.length - 1;
  if (lowPower) index = Math.min(index, 1);
  const w = widths[index];
  const k = portrait ? "p" : "l";
  const density = lowPower ? 0.5 : 1;
  return {
    key: `${k}-${w}`,
    sketch: `/images/hero/sketch-${k}-${w}.webp`,
    render: `/images/hero/render-${k}-${w}.webp`,
    depth: `/images/hero/depth-${k}.jpg`,
    aspect,
    focus: portrait ? [0.5, 0.36] : [0.6, 0.46],
    segments: portrait ? [Math.round(140 * density), Math.round(248 * density)] : [Math.round(256 * density), Math.round(144 * density)],
  };
}

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Lapisan interaktif hero.
 * - webgl   : sketsa → render dengan relief 3D mengikuti scroll dan pointer
 * - flat    : tanpa WebGL, sapuan 2D mengikuti scroll
 * - compare : prefers-reduced-motion, slider sketsa/render tanpa gerakan otomatis
 */
export function HeroStage({ renderAlt, compareLabel }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>("pending");
  const [ready, setReady] = useState(false);
  const [split, setSplit] = useState(50);

  useEffect(() => {
    // Keputusan mode bergantung pada kemampuan perangkat, jadi baru bisa diambil di klien.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setMode("compare");
    else setMode(webglAvailable() ? "webgl" : "flat");
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const section = root?.closest<HTMLElement>("[data-hero]");
    if (!root || !section || mode === "pending" || mode === "compare") return;

    let scene: HeroScene | null = null;
    let disposed = false;
    let raf = 0;
    let inView = true;
    let progress = 0;
    let lastStage = "";
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowPower = (nav.deviceMemory ?? 8) <= 4 || (!finePointer && Math.min(window.innerWidth, window.innerHeight) < 600);
    const dprCap = lowPower ? 1.5 : 2;

    const measure = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
    };

    const frame = (now: number) => {
      raf = 0;
      if (disposed) return;
      const target = measure();
      progress += (target - progress) * 0.14;
      if (Math.abs(target - progress) < 0.0004) progress = target;
      if (finePointer) {
        pointer.x += (pointer.tx - pointer.x) * 0.06;
        pointer.y += (pointer.ty - pointer.y) * 0.06;
      } else {
        // Tanpa kursor: ayunan pelan agar relief tetap terasa di layar sentuh.
        pointer.x = Math.sin(now / 2600) * 0.35;
        pointer.y = Math.cos(now / 3400) * 0.2;
      }
      section.style.setProperty("--p", progress.toFixed(4));
      // Tahap 3: keterangan dilepas sebelum hero ikut tergulir ke bawah rel.
      const stage = progress < 0.2 ? "0" : progress < 0.68 ? "1" : progress < 0.93 ? "2" : "3";
      if (stage !== lastStage) {
        lastStage = stage;
        section.dataset.stage = stage;
      }
      section.dataset.content = progress > 0.27 ? "off" : "on";
      if (scene) scene.render(progress, pointer.x, pointer.y, now / 1000);
      else root.style.setProperty("--split", smooth(0.06, 0.64, progress).toFixed(4));
      if (inView && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!raf && inView && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      start();
    });
    io.observe(section);
    const onVisibility = () => start();
    document.addEventListener("visibilitychange", onVisibility);
    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });

    let ro: ResizeObserver | null = null;
    let cancelBoot = () => {};
    if (mode === "webgl" && canvasRef.current) {
      const canvas = canvasRef.current;
      const boot = () => {
        cancelBoot();
        void import("./heroScene")
          .then(async ({ createHeroScene }) => {
            if (disposed) return;
            const created = createHeroScene(canvas);
            const size = () => {
              const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
              const w = root.clientWidth;
              const h = root.clientHeight;
              created.resize(w, h, dpr);
              const set = pickSet(w, h, dpr, lowPower);
              if (set.key !== created.key) return created.load(set);
              return Promise.resolve(true);
            };
            const ok = await size();
            if (disposed || !ok) {
              if (disposed) created.dispose();
              return;
            }
            scene = created;
            created.render(progress, pointer.x, pointer.y, performance.now() / 1000);
            setReady(true);
            let timer = 0;
            ro = new ResizeObserver(() => {
              window.clearTimeout(timer);
              timer = window.setTimeout(() => void size(), 120);
            });
            ro.observe(root);
          })
          .catch(() => {
            // Konteks WebGL gagal dibuat: turun ke sapuan 2D.
            if (!disposed) setMode("flat");
          });
      };
      // Poster sketsa sudah tampil, jadi adegan 3D baru disiapkan saat browser senggang
      // setelah halaman selesai dimuat, atau segera begitu pengunjung mulai berinteraksi.
      const events = ["scroll", "pointerdown", "touchstart", "keydown"] as const;
      let idle = 0;
      let timer = 0;
      const schedule = () => {
        if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(boot, { timeout: 2000 });
        else timer = window.setTimeout(boot, 300);
      };
      cancelBoot = () => {
        cancelBoot = () => {};
        events.forEach((name) => window.removeEventListener(name, boot));
        window.removeEventListener("load", schedule);
        if (idle) window.cancelIdleCallback(idle);
        window.clearTimeout(timer);
      };
      events.forEach((name) => window.addEventListener(name, boot, { passive: true, once: true }));
      if (document.readyState === "complete") schedule();
      else window.addEventListener("load", schedule, { once: true });
    }
    start();

    return () => {
      disposed = true;
      cancelBoot();
      cancelAnimationFrame(raf);
      io.disconnect();
      ro?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      scene?.dispose();
      section.style.removeProperty("--p");
      delete section.dataset.stage;
      delete section.dataset.content;
    };
  }, [mode]);

  const showRender = mode === "flat" || mode === "compare";
  return (
    <div ref={rootRef} className="hero__stage" data-mode={mode} style={mode === "compare" ? ({ "--split": split / 100 } as React.CSSProperties) : undefined}>
      {mode === "webgl" && <canvas ref={canvasRef} className={`hero__canvas${ready ? " is-ready" : ""}`} aria-hidden />}
      {showRender && (
        <picture className="hero__render">
          <source media="(max-aspect-ratio: 4/5)" srcSet={heroSrcSet("render", "p")} sizes="100vw" />
          <img src="/images/hero/render-l-1600.webp" srcSet={heroSrcSet("render", "l")} sizes="100vw" alt={renderAlt} decoding="async" />
        </picture>
      )}
      {mode === "compare" && (
        <label className="hero__compare">
          <span>{compareLabel}</span>
          <input type="range" min={0} max={100} value={split} onChange={(e) => setSplit(Number(e.target.value))} />
        </label>
      )}
    </div>
  );
}
