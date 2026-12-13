"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "@/components/ui/icons";
import { GuestName } from "@/components/work/GuestName";
import { follow, wake } from "@/lib/follow";

export type NameItem = {
  key: string;
  /** Tulisan di roda. */
  name: string;
  /** Keterangan gambar. */
  title: string;
  kind: string;
  src: string;
  srcSet?: string;
  guest?: boolean;
};

type View = { index: number; prev: number; dir: 1 | -1 };

/** Sudut antar nama di roda, dalam derajat. */
const STEP = 17;
const SIZES = "(min-width: 64rem) 42vw, 100vw";

/**
 * Roda nama. Dengan motion aktif, panggung ditahan dan nama-nama berputar pada
 * sebuah silinder mengikuti gulir; nama di garis tengah menentukan gambar yang
 * tampil. Tanpa motion (atau layar terlalu pendek) nama tersusun sebagai dinding
 * teks biasa dan tidak ada yang ditahan.
 */
export function NameWheel({
  items,
  title,
  cta,
  guest,
}: {
  items: NameItem[];
  title: string;
  cta: { href: string; label: string };
  guest: { empty: string; named: string; href: string };
}) {
  const runRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>({ index: 0, prev: -1, dir: 1 });
  // Keterangan mengikuti gambar yang benar-benar sudah tampil, bukan nama yang baru lewat.
  const [seen, setSeen] = useState(0);
  const onSeen = useCallback((key: string) => setSeen(items.findIndex((item) => item.key === key)), [items]);

  useEffect(() => {
    const run = runRef.current;
    const list = listRef.current;
    if (!run || !list) return;
    const mq = window.matchMedia("(min-height: 34rem) and (prefers-reduced-motion: no-preference)");
    const rows = Array.from(list.children) as HTMLElement[];
    const count = rows.length;
    const shown = rows.map(() => true);
    let active = false;
    let per = 1;
    let hold = 0;
    let radius = 0;
    let reach = 4.2;
    let current = -1;
    let timer = 0;
    let before = Number.NaN;

    const target = () => {
      if (!active) return 0;
      return Math.min(count - 1, Math.max(0, (-run.getBoundingClientRect().top - hold) / per));
    };
    const apply = (raw: number) => {
      if (!active) return;
      // Sedikit "klik" di tiap nama: roda cenderung berhenti tepat di garis tengah.
      const base = Math.floor(raw);
      const f = raw - base;
      const p = base + f + (f * f * (3 - 2 * f) - f) * 0.7;
      for (let i = 0; i < count; i++) {
        const row = rows[i];
        const d = i - p;
        const a = Math.abs(d);
        if (a >= reach) {
          // Di luar jangkauan: dilipat jadi titik, supaya tidak menumpuk di atas nama lain
          // tetapi tetap terbaca pembaca layar dan tetap bisa menerima fokus.
          if (shown[i]) {
            shown[i] = false;
            row.style.opacity = "0";
            row.style.transform = "scale(0)";
          }
          continue;
        }
        shown[i] = true;
        row.style.transform = `translate3d(0, -50%, ${(-radius).toFixed(1)}px) rotateX(${(-d * STEP).toFixed(2)}deg) translateZ(${radius.toFixed(1)}px)`;
        row.style.opacity = (a < 1 ? 1 - a * 0.58 : 0.42 * (1 - (a - 1) / (reach - 1))).toFixed(3);
      }
      // Bingkai gambar ikut condong searah putaran, lalu tegak lagi saat roda berhenti.
      const speed = Number.isNaN(before) ? 0 : raw - before;
      before = raw;
      frameRef.current?.style.setProperty("--tilt", Math.max(-5, Math.min(5, speed * 90)).toFixed(2));
      const index = Math.round(p);
      if (index === current) return;
      if (current >= 0) rows[current].removeAttribute("data-on");
      rows[index].setAttribute("data-on", "");
      current = index;
      // Gambar baru menyusul setelah roda melambat, supaya gulir cepat tidak memuat semuanya.
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setView((v) => (v.index === index ? v : { index, prev: v.index, dir: index > v.index ? 1 : -1 }));
      }, 110);
    };
    const layout = () => {
      active = mq.matches;
      run.dataset.pinned = String(active);
      if (!active) {
        rows.forEach((row, i) => {
          shown[i] = true;
          row.style.transform = "";
          row.style.opacity = "";
          row.removeAttribute("data-on");
        });
        current = -1;
        frameRef.current?.style.removeProperty("--tilt");
        return;
      }
      const total = Math.max(1, run.offsetHeight - window.innerHeight);
      hold = total * 0.05;
      per = (total - hold * 2) / (count - 1);
      const pitch = rows[0].offsetHeight * 1.04;
      radius = pitch / (2 * Math.tan((STEP * Math.PI) / 360));
      // Nama memudar habis sebelum menyentuh tepi kotak roda.
      const room = Math.min(1, Math.max(0.35, (list.clientHeight / 2 - pitch * 0.55) / radius));
      reach = Math.min(4.2, Math.max(1.6, Math.asin(room) / ((STEP * Math.PI) / 180)));
      current = -1;
      shown.fill(true);
      wake();
    };
    // Tautan di roda (rumah pengunjung) dibawa ke garis tengah saat mendapat fokus.
    const onFocus = (event: FocusEvent) => {
      if (!active) return;
      const index = rows.findIndex((row) => row.contains(event.target as Node));
      if (index < 0 || index === current) return;
      const top = run.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + hold + index * per });
    };

    layout();
    const stop = follow(target, apply, 110);
    const ro = new ResizeObserver(layout);
    ro.observe(run);
    window.addEventListener("resize", layout);
    mq.addEventListener("change", layout);
    list.addEventListener("focusin", onFocus);
    return () => {
      stop();
      ro.disconnect();
      window.clearTimeout(timer);
      window.removeEventListener("resize", layout);
      mq.removeEventListener("change", layout);
      list.removeEventListener("focusin", onFocus);
    };
  }, []);

  const shown = items[view.index];
  const caption = items[seen] ?? shown;
  // Di bawah lapis yang tampil: gambar sebelumnya, plus tetangga kiri-kanan yang dimuat lebih dulu.
  const behind = [view.prev, view.index - 1, view.index + 1].filter((i, at, all) => i >= 0 && i < items.length && i !== view.index && all.indexOf(i) === at);
  return (
    <div className="nms__run" ref={runRef} style={{ "--count": items.length } as React.CSSProperties}>
      <div className="nms__stage">
        <div className="wrap nms__in">
          <div className="nms__head">
            <h2 className="t-title" data-reveal>
              {title}
            </h2>
            <Link href={cta.href} className="link" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              {cta.label}
              <ArrowRight className="arrow" />
            </Link>
          </div>
          <div className="nms__wheel" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            <ul className="nms__list" ref={listRef}>
              {items.map((item) => (
                <li key={item.key}>{item.guest ? <GuestName empty={guest.empty} named={guest.named} href={guest.href} /> : item.name}</li>
              ))}
            </ul>
          </div>
          <figure className="nms__view" data-reveal style={{ "--i": 3 } as React.CSSProperties}>
            <div className="nms__frame" ref={frameRef}>
              {behind.map((i) => (
                <Layer key={items[i].key} item={items[i]} role={i === view.prev ? "under" : "ahead"} dir={view.dir} />
              ))}
              <Layer key={shown.key} item={shown} role="in" dir={view.dir} onSeen={onSeen} />
            </div>
            <figcaption className="nms__cap">
              <span className="nms__capin" key={caption.key}>
                <span className="nms__capname">{caption.title}</span>
                {caption.kind && <span className="t-small soft">{caption.kind}</span>}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}

/** Satu lapis gambar di bingkai. Lapis "in" baru tersingkap setelah gambarnya selesai dimuat. */
function Layer({
  item,
  role,
  dir,
  onSeen,
}: {
  item: NameItem;
  role: "in" | "under" | "ahead";
  dir: 1 | -1;
  onSeen?: (key: string) => void;
}) {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);
  const check = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) setReady(true);
  }, []);
  const hidden = role !== "in";
  useEffect(() => {
    if (ready && !hidden) onSeen?.(item.key);
  }, [ready, hidden, item.key, onSeen]);
  return (
    <div className="nms__layer" data-role={role} data-dir={dir} data-ready={ready} aria-hidden={hidden || undefined}>
      {item.srcSet ? (
        // eslint-disable-next-line @next/next/no-img-element -- sketsa hero sudah punya srcset sendiri
        <img ref={check} src={item.src} srcSet={item.srcSet} sizes={SIZES} alt={hidden ? "" : item.title} decoding="async" onLoad={done} />
      ) : (
        <Image ref={check} src={item.src} alt={hidden ? "" : item.title} fill sizes={SIZES} onLoad={done} />
      )}
    </div>
  );
}
