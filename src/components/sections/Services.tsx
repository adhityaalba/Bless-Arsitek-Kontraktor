import { ServiceIndex, type ServiceRow } from "@/components/sections/ServiceIndex";
import { SheetLabel } from "@/components/ui/SheetLabel";
import { serviceIds, serviceImages } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { projectBySlug, projectImage } from "@/content/portfolio";
import { projectTitle } from "@/lib/projects";
import { fillTemplate, waLink } from "@/lib/whatsapp";

export function Services({ dict }: { dict: Dict }) {
  const s = dict.services;
  const rows: ServiceRow[] = serviceIds.map((id, i) => {
    const project = projectBySlug(serviceImages[id]);
    return {
      id,
      no: `S-${String(i + 1).padStart(2, "0")}`,
      name: s.items[id].name,
      body: s.items[id].body,
      image: projectImage(project.slug),
      width: project.w,
      height: project.h,
      caption: `${s.caption}: ${projectTitle(dict, project)}`,
      href: waLink(fillTemplate(dict.wa.service, { service: s.items[id].name })),
    };
  });
  return (
    <section className="section" data-theme="paper" id="layanan">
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
        <ServiceIndex rows={rows} askLabel={s.ask} />
      </div>
    </section>
  );
}
