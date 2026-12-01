"use client";
import { useEffect, useRef, useState } from "react";
import type { PhoneScreenData } from "@/components/ui/phone-showcase";

export interface WalkthroughStep { title: string; body: string; screen: PhoneScreenData }
export function Walkthrough({ steps }: { steps: WalkthroughStep[] }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const items = Array.from(list.current?.querySelectorAll<HTMLElement>(".journey-step") ?? []);
    const update = () => {
      const target = window.innerHeight * .6;
      let nearest = -1, distance = Infinity;
      items.forEach((item, index) => { const rect = item.getBoundingClientRect(); const d = Math.abs(rect.top + rect.height / 2 - target); if (d < distance) { nearest = index; distance = d; } });
      const bounds = list.current?.getBoundingClientRect();
      setActive(bounds && bounds.top < window.innerHeight && bounds.bottom > 0 ? nearest : -1);
    };
    update(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <ol ref={list} className="journey-list" style={{"--journey-progress": `${Math.max(0, active) * 25}%`} as React.CSSProperties}>{steps.map((step, index) => <li className={`journey-step${active === index ? " is-current" : ""}`} key={step.title}><span className="journey-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.body}</p>{index === 1 && <span className="sr-only">A genuine recommended lesson screenshot will be added here when available.</span>}</div></li>)}</ol>;
}
