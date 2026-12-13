import { WaButton } from "@/components/ui/WaButton";
import type { Dict } from "@/content/dictionaries";
import { ProcessStack } from "./ProcessStack";

export function Process({ dict }: { dict: Dict }) {
  const p = dict.process;
  return (
    <section className="sec prc" id="alur" data-field="ink">
      <div className="wrap">
        <ProcessStack steps={p.steps} modelAlt={p.modelAlt}>
          <div className="prc__cta" data-reveal>
            <WaButton message={dict.wa.general}>{p.cta}</WaButton>
          </div>
        </ProcessStack>
      </div>
    </section>
  );
}
