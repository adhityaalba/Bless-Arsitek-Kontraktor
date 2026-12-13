import { serviceIds, serviceImages } from "@/content/business";
import type { Dict } from "@/content/dictionaries";
import { projectBySlug, projectImage } from "@/content/portfolio";
import { projectTitle } from "@/lib/projects";
import { fillTemplate, waLink } from "@/lib/whatsapp";
import { ServiceRows, type ServiceRow } from "./ServiceRows";

/** Lima layanan pada satu sumbu; satu bingkai foto ditahan dan berganti mengikuti layanan yang dibaca. */
export function Services({ dict }: { dict: Dict }) {
  const s = dict.services;
  const rows: ServiceRow[] = serviceIds.map((id) => {
    const project = projectBySlug(serviceImages[id]);
    return {
      id,
      name: s.items[id].name,
      body: s.items[id].body,
      href: waLink(fillTemplate(dict.wa.service, { service: s.items[id].name })),
      image: projectImage(project.slug),
      caption: projectTitle(dict, project),
    };
  });
  return (
    <section className="sec svc" id="layanan" data-field="stone">
      <div className="wrap">
        <div className="g12 svc__intro">
          <h2 className="t-head svc__title" data-reveal>
            {s.title}
          </h2>
          <p className="t-lead svc__lead" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            {s.lead}
          </p>
        </div>
        <ServiceRows rows={rows} ask={s.ask} />
      </div>
    </section>
  );
}
