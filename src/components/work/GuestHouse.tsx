"use client";

import { useId, useState } from "react";
import { heroSrcSet } from "@/components/hero/heroImages";
import { WhatsApp } from "@/components/ui/icons";
import { setGuestName, useGuestName } from "@/lib/guest";
import { fillTemplate, waLink } from "@/lib/whatsapp";

type Props = {
  labels: { kind: string; prefix: string; nameLabel: string; namePlaceholder: string; plotLabel: string; plotPlaceholder: string; cta: string; alt: string };
  messages: { general: string; withSize: string; noSize: string };
};

/**
 * Karya berikutnya: pengunjung menulis namanya dan sketsa ini menjadi "Rumah <nama>".
 * Tombolnya membuka WhatsApp dengan nama dan ukuran lahan yang sudah terisi.
 * Tanpa JavaScript tombol tetap menuju WhatsApp dengan pesan umum.
 */
export function GuestHouse({ labels, messages }: Props) {
  const uid = useId();
  const name = useGuestName();
  const [plot, setPlot] = useState("");
  const who = name.trim();
  const size = plot.trim();
  const message = who ? fillTemplate(size ? messages.withSize : messages.noSize, { name: who, size }) : messages.general;
  const href = waLink(message);

  return (
    <li className="tile tile--guest" data-size="guest" id="rumah-anda" data-reveal="tile" style={{ "--i": 1 } as React.CSSProperties}>
      <div className="tile__media">
        <picture>
          <img src="/images/hero/sketch-l-1600.webp" srcSet={heroSrcSet("sketch", "l")} sizes="(min-width: 64rem) 34vw, 100vw" alt={labels.alt} loading="lazy" decoding="async" />
        </picture>
      </div>
      <form
        className="guest"
        onSubmit={(e) => {
          e.preventDefault();
          if (href) window.open(href, "_blank", "noopener,noreferrer");
        }}
      >
        <label className="guest__name t-lead" htmlFor={`${uid}-name`}>
          <span>{labels.prefix}</span>
          <input
            id={`${uid}-name`}
            type="text"
            value={name}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder={labels.namePlaceholder}
            aria-label={labels.nameLabel}
            maxLength={40}
            autoComplete="name"
            enterKeyHint="go"
          />
        </label>
        <label className="guest__plot" htmlFor={`${uid}-plot`}>
          <span className="t-small soft">{labels.plotLabel}</span>
          <input id={`${uid}-plot`} type="text" value={plot} onChange={(e) => setPlot(e.target.value)} placeholder={labels.plotPlaceholder} maxLength={30} autoComplete="off" />
        </label>
        {href && (
          <a className="btn guest__cta" href={href} target="_blank" rel="noopener noreferrer">
            <WhatsApp className="btn__icon" />
            {labels.cta}
          </a>
        )}
        <p className="t-small soft guest__kind">{labels.kind}</p>
      </form>
    </li>
  );
}
