import { NameWheel, type NameItem } from "@/components/sections/NameWheel";
import { heroSrcSet } from "@/components/hero/heroImages";
import type { Dict, Locale } from "@/content/dictionaries";
import { projectImage, projects } from "@/content/portfolio";
import { projectTitle } from "@/lib/projects";

/**
 * Nama-nama rumah. Setiap karya Bless punya nama pemiliknya; di sini nama itu
 * berputar di sebuah roda dan gambar rumahnya ikut berganti. Baris terakhir
 * adalah rumah pengunjung, masih berupa sketsa.
 */
export function Names({ lang, dict }: { lang: Locale; dict: Dict }) {
  const n = dict.names;
  const items: NameItem[] = projects.map((p) => ({
    key: p.slug,
    name:
      p.category === "arsitek"
        ? (p.owner ?? "")
        : p.category === "kontraktor"
          ? n.builtWo
          : p.titleKey === "workshop"
            ? n.workshop
            : projectTitle(dict, p),
    title: projectTitle(dict, p),
    kind: dict.portfolio.categories[p.category],
    src: projectImage(p.slug),
  }));
  items.push({
    key: "guest",
    name: n.guest,
    title: n.guestCaption,
    kind: "",
    src: "/images/hero/sketch-l-1600.webp",
    srcSet: heroSrcSet("sketch", "l"),
    guest: true,
  });
  return (
    <section className="nms" data-field="ink">
      <NameWheel
        items={items}
        title={n.title}
        cta={{ href: `/${lang}/portofolio`, label: n.cta }}
        guest={{ empty: n.guest, named: n.guestNamed, href: `/${lang}#rumah-anda` }}
      />
    </section>
  );
}
