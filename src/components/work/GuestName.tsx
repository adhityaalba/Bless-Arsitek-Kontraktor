"use client";

import { useGuestName } from "@/lib/guest";
import { fillTemplate } from "@/lib/whatsapp";

/** Baris terakhir daftar nama: rumah pengunjung, memakai nama yang ia tulis di panel karya. */
export function GuestName({ empty, named, href }: { empty: string; named: string; href: string }) {
  const name = useGuestName().trim();
  return (
    <a className="nms__guest" href={href}>
      {name ? fillTemplate(named, { name }) : empty}
    </a>
  );
}
