"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "@/components/ui/icons";

/** Thumbnail lokal; iframe YouTube baru dimuat setelah tombol putar ditekan. */
export function VideoLite({ id, title, playLabel }: { id: string; title: string; playLabel: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="vid">
      <div className="vid__frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={playLabel}>
            <Image src={`/images/video/${id}.jpg`} alt="" fill sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 46vw, 92vw" loading="lazy" />
            <span className="vid__play">
              <Play />
            </span>
          </button>
        )}
      </div>
      <figcaption className="t-body">{title}</figcaption>
    </figure>
  );
}
