"use client";

import { useState } from "react";

/** Peta dimuat hanya setelah diminta agar halaman tetap ringan dan tanpa pelacak pihak ketiga di awal. */
export function MapEmbed({ src, title, label }: { src: string; title: string; label: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="ct__map">
      {loaded ? (
        <iframe src={src} title={title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <button type="button" className="btn btn--line btn--sm" onClick={() => setLoaded(true)}>
          {label}
        </button>
      )}
    </div>
  );
}
