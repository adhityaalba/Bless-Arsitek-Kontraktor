"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __blessMotion?: boolean;
  }
}

/**
 * Satu lapisan motion untuk seluruh halaman:
 * - [data-reveal]  → kelas .is-in saat masuk viewport (transisi CSS)
 * - [data-draw]    → garis SVG "digambar pensil" mengikuti scroll (GSAP scrub)
 * - [data-parallax]→ geser halus mengikuti scroll (GSAP scrub)
 * Reduced motion: semua konten langsung tampak, tanpa GSAP.
 */
export function MotionLayer() {
  useEffect(() => {
    window.__blessMotion = true;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reduced || !("IntersectionObserver" in window)) {
      root.classList.remove("motion");
      return;
    }
    root.classList.add("motion");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    targets.forEach((el) => io.observe(el));

    let disposed = false;
    let revert: (() => void) | undefined;
    const hasScrub = document.querySelector("[data-draw], [data-parallax]");
    if (hasScrub) {
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          document.querySelectorAll<SVGGeometryElement>("[data-draw]").forEach((path) => {
            const length = path.getTotalLength();
            gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
            gsap.to(path, {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: {
                trigger: path.closest("[data-draw-scope]") ?? path,
                start: path.dataset.drawStart ?? "top 78%",
                end: path.dataset.drawEnd ?? "top 30%",
                scrub: 0.6,
              },
            });
          });
          const mm = gsap.matchMedia();
          mm.add("(min-width: 48rem)", () => {
            document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
              const amount = Number(el.dataset.parallax || 6);
              gsap.fromTo(
                el,
                { yPercent: -amount },
                { yPercent: amount, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } },
              );
            });
          });
        });
        revert = () => ctx.revert();
        // Hitung ulang setelah font dan gambar selesai agar posisi trigger tepat.
        void document.fonts?.ready.then(() => !disposed && ScrollTrigger.refresh());
        window.addEventListener("load", () => !disposed && ScrollTrigger.refresh(), { once: true });
      });
    }

    return () => {
      disposed = true;
      io.disconnect();
      revert?.();
    };
  }, []);

  return null;
}
