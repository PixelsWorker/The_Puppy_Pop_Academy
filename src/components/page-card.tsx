"use client";

import { TransitionLink } from "@/components/motion/transition-link";
import { AcademyIcon } from "@/components/icons/fa-icon";
import type { AcademyPage } from "@/content/pages";
import type { CSSProperties, PointerEvent } from "react";

export function PageCard({
  page,
  tabIndex,
}: {
  page: Pick<AcademyPage, "title" | "path" | "summary" | "group"> & Partial<Pick<AcademyPage, "excerpt">>;
  tabIndex?: number;
}) {
  const moveGlow = (event: PointerEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    event.currentTarget.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };
  return (
    <TransitionLink
      className="page-card"
      href={page.path}
      tabIndex={tabIndex}
      onPointerMove={moveGlow}
      style={{ "--mx": "50%", "--my": "50%" } as CSSProperties}
    >
      <div className="page-card-body">
        <span className="eyebrow">{page.group}</span>
        <h3>{page.title}</h3>
        <p>{page.excerpt || page.summary}</p>
      </div>
      <span className="text-link">
        Explore <AcademyIcon name="arrowUpRight" className="size-3.5" />
      </span>
    </TransitionLink>
  );
}
