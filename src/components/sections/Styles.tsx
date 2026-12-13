import { StyleSelector, type StyleOption } from "@/components/sections/StyleSelector";
import { SheetLabel } from "@/components/ui/SheetLabel";
import { styleIds, styleImages, styleSizes } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { fillTemplate } from "@/lib/whatsapp";

export function Styles({ dict }: { dict: Dict }) {
  const s = dict.styles;
  const options: StyleOption[] = styleIds.map((id) => ({
    id,
    name: s.items[id].name,
    body: s.items[id].body,
    image: styleImages[id],
    alt: fillTemplate(s.alt, { style: s.items[id].name }),
    sizes: styleSizes[id].map(([w, d]) => ({ w, d })),
  }));
  return (
    <section className="section section--grid" data-theme="dark" id="gaya">
      <div className="container">
        <SheetLabel no={s.sheet}>{s.label}</SheetLabel>
        <div className="section-head">
          <h2 className="h2" data-reveal>
            {s.title}
          </h2>
          <p className="lead" data-reveal>
            {s.lead}
          </p>
        </div>
        <StyleSelector
          options={options}
          labels={{ sizes: s.sizesLabel, twoStorey: s.twoStorey, width: s.width, depth: s.depth, ask: s.ask, note: s.note, select: s.select }}
          messages={{ withSize: dict.wa.style, noSize: dict.wa.styleNoSize }}
        />
      </div>
    </section>
  );
}
