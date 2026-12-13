import type { Dict } from "@/content/dictionaries";
import type { Project } from "@/content/portfolio";
import { fillTemplate } from "./whatsapp";

/** Judul proyek sesuai bahasa: "Rumah {owner}" atau judul ruang dari dictionary. */
export function projectTitle(dict: Dict, project: Project): string {
  if (project.titleKey) return dict.portfolio.titles[project.titleKey];
  return fillTemplate(dict.portfolio.house, { owner: project.owner ?? "" });
}
