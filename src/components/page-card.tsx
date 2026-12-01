import { TransitionLink } from "@/components/motion/transition-link";
import type { AcademyPage } from "@/content/pages";

export function PageCard({ page }: { page: Pick<AcademyPage, "title" | "path" | "summary" | "group"> }) {
  return <TransitionLink className="page-card" href={page.path}><span className="eyebrow">{page.group}</span><h3>{page.title}</h3><p>{page.summary}</p><span className="text-link">Explore <span aria-hidden="true">↗</span></span></TransitionLink>;
}
