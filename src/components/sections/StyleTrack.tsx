"use client";

import { useEffect, useRef } from "react";
import { follow, wake } from "@/lib/follow";

/**
 * Panggung gaya rumah. Di layar lebar dengan motion aktif, panggung ditahan dan
 * deretan kartu melintas dari kanan ke kiri mengikuti gulir; tiap kartu sedikit
 * berputar di ruang 3D menurut jaraknya dari tengah layar. Tanpa itu, kartu
 * tersusun biasa dan tidak ada yang ditahan.
 */
export function StyleTrack({ ground, children }: { ground: React.ReactNode; children: React.ReactNode }) {
  const runRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = runRef.current;
    const track = trackRef.current;
    if (!run || !track) return;
    const mq = window.matchMedia("(min-width: 64rem) and (min-height: 36rem) and (prefers-reduced-motion: no-preference)");
    let active = false;
    let travel = 0;
    let cards: { el: HTMLElement; centre: number }[] = [];
    let intro: HTMLElement | null = null;

    const target = () => {
      if (!active) return 0;
      const rect = run.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
    };
    const apply = (progress: number) => {
      if (!active) return;
      const x = progress * travel;
      track.style.transform = `translate3d(${(-x).toFixed(1)}px, 0, 0)`;
      const vw = window.innerWidth;
      // Pembuka tetap di tempatnya dan memudar sebelum kartu pertama sampai, jadi teksnya
      // tidak pernah terseret ke tepi layar.
      if (intro) {
        const fade = Math.max(0, 1 - x / (intro.offsetWidth * 0.18));
        intro.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
        intro.style.opacity = fade.toFixed(3);
        intro.style.visibility = fade === 0 ? "hidden" : "";
      }
      for (const card of cards) {
        const d = Math.max(-1, Math.min(1, (card.centre - x - vw / 2) / vw));
        card.el.style.setProperty("--d", d.toFixed(3));
      }
    };
    const layout = () => {
      active = mq.matches;
      run.dataset.pinned = String(active);
      if (!active) {
        run.style.height = "";
        track.style.transform = "";
        cards.forEach((card) => card.el.style.removeProperty("--d"));
        if (intro) {
          intro.style.opacity = "";
          intro.style.transform = "";
          intro.style.visibility = "";
        }
        return;
      }
      travel = Math.max(0, track.offsetWidth - window.innerWidth);
      // Ditahan paling lama dua layar agar halaman tidak terasa macet.
      run.style.height = `${window.innerHeight + Math.min(travel, window.innerHeight * 2)}px`;
      intro = track.querySelector<HTMLElement>(".sty__intro");
      cards = Array.from(track.querySelectorAll<HTMLElement>("[data-card]")).map((el) => ({ el, centre: el.offsetLeft + el.offsetWidth / 2 }));
      wake();
    };

    layout();
    const stop = follow(target, apply, 130);
    const ro = new ResizeObserver(layout);
    ro.observe(track);
    window.addEventListener("resize", layout);
    mq.addEventListener("change", layout);
    return () => {
      stop();
      ro.disconnect();
      window.removeEventListener("resize", layout);
      mq.removeEventListener("change", layout);
    };
  }, []);

  return (
    <div className="sty__run" ref={runRef}>
      <div className="sty__stage">
        {ground}
        <div className="sty__track" ref={trackRef}>
          {children}
        </div>
      </div>
    </div>
  );
}
