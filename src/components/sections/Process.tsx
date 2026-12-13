import { ProcessStack } from "@/components/sections/ProcessStack";
import { SheetLabel } from "@/components/ui/SheetLabel";
import { WaButton } from "@/components/ui/WaButton";
import type { Dict } from "@/content/dictionaries";

export function Process({ dict }: { dict: Dict }) {
  const p = dict.process;
  return (
    <section className="section section--grid" data-theme="dark" id="alur">
      <div className="container">
        <SheetLabel no={p.sheet}>{p.label}</SheetLabel>
        <div className="section-head">
          <h2 className="h2" data-reveal>
            {p.title}
          </h2>
        </div>
        <ProcessStack steps={p.steps} stepLabel={p.stepLabel} modelAlt={p.modelAlt} />
        <div className="proc__cta" data-reveal>
          <WaButton message={dict.wa.general}>{p.cta}</WaButton>
        </div>
      </div>
    </section>
  );
}
