"use client";

import { useEffect } from "react";
import { follow } from "@/lib/follow";

declare global {
  interface Window {
    __blessMotion?: boolean;
  }
}

/**
 * Satu lapisan motion untuk seluruh halaman:
 * - [data-reveal]     → kelas .is-in saat masuk viewport (transisi CSS, berurutan lewat --i),
 *                       termasuk elemen yang baru dipasang (mis. hasil filter portofolio)
 * - [data-parallax]   → gambar bergeser pelan di dalam bingkainya, dihaluskan
 * - .bar__progress    → garis emas di navbar memanjang mengikuti jauhnya gulir
 * Reduced motion: semua konten langsung tampak, tanpa gerakan.
 */
export function MotionLayer() {
  useEffect(() => {
    window.__blessMotion = true;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      root.classList.remove("motion");
      return;
    }
    root.classList.add("motion");

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          reveal.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    // Parallax: hanya gambar yang sedang terlihat yang punya pengikut.
    const stops = new Map<Element, () => void>();
    const parallax = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting && !stops.has(el)) {
            const host = el.parentElement ?? el;
            const amount = Number(el.dataset.parallax || 3);
            stops.set(
              el,
              follow(
                () => {
                  const rect = host.getBoundingClientRect();
                  const vh = window.innerHeight;
                  return Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2)));
                },
                (t) => {
                  el.style.transform = `translate3d(0, ${(-t * amount).toFixed(2)}%, 0) scale(${(1 + amount / 45).toFixed(3)})`;
                },
                140,
              ),
            );
          } else if (!entry.isIntersecting) {
            stops.get(el)?.();
            stops.delete(el);
          }
        }
      },
      { rootMargin: "15% 0px" },
    );

    const adopt = (scope: ParentNode) => {
      scope.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => reveal.observe(el));
      scope.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => parallax.observe(el));
    };
    adopt(document);
    const grown = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches("[data-reveal]:not(.is-in)")) reveal.observe(node);
          adopt(node);
        });
      }
    });
    grown.observe(document.body, { childList: true, subtree: true });

    const bar = document.querySelector<HTMLElement>(".bar__progress");
    const stopBar = bar
      ? follow(
          () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            return max > 0 ? Math.min(1, window.scrollY / max) : 0;
          },
          (v) => {
            bar.style.transform = `scaleX(${v.toFixed(4)})`;
          },
          160,
        )
      : null;

    return () => {
      reveal.disconnect();
      parallax.disconnect();
      grown.disconnect();
      stops.forEach((stop) => stop());
      stopBar?.();
    };
  }, []);

  return null;
}
