"use client";

import { useEffect, useState } from "react";
import { WhatsApp } from "@/components/ui/icons";
import { waLink } from "@/lib/whatsapp";

/** Tombol WA mengambang untuk mobile/tablet; muncul setelah hero, sembunyi mulai form order. */
export function FloatingWa({ message, label, text }: { message: string; label: string; text: string }) {
  const [visible, setVisible] = useState(false);
  const href = waLink(message);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // Hero punya CTA sendiri; tombol baru muncul setelah hero lewat.
      const hero = document.getElementById("top");
      const start = hero ? hero.offsetHeight - window.innerHeight * 0.4 : window.innerHeight * 0.6;
      // Di area form order tombol ini menutupi tombol kirim, jadi disembunyikan.
      const contact = document.getElementById("kontak");
      const end = contact ? contact.offsetTop - window.innerHeight * 0.5 : max - 260;
      setVisible(y > start && y < end);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!href) return null;
  return (
    <a className={`fab${visible ? " is-visible" : ""}`} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} tabIndex={visible ? 0 : -1}>
      <WhatsApp />
      {text}
    </a>
  );
}
