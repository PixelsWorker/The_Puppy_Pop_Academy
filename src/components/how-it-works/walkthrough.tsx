"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { PhoneScreenData } from "@/components/ui/phone-showcase";
import { PhoneShowcase } from "@/components/ui/phone-showcase";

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
  return <ol ref={list} className="journey-list" style={{"--journey-progress": `${Math.max(0, active) * 25}%`} as React.CSSProperties}>{steps.map((step, index) => <li className={`journey-step${active === index ? " is-current" : ""}${index === 1 ? " journey-step--showcase" : ""}`} key={step.title}><span className="journey-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{renderStepText(step.body)}</p>{index === 1 && <span className="sr-only">A genuine recommended lesson screenshot will be added here when available.</span>}</div>{index === 1 && <div className="journey-step-demo"><PhoneShowcase screen={step.screen} stepKey="step-2" caption="Temporary illustration · genuine recommended lesson screenshot pending" /></div>}</li>)}</ol>;
}

function renderStepText(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]*\)|\*\*[^*]+\*\*)/g).map((part,index)=>{
    const link=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if(link) return link[2].startsWith("/") ? <Link key={`${index}-${part}`} href={link[2]}>{link[1]}</Link> : <a key={`${index}-${part}`} href={link[2]} target="_blank" rel="noreferrer">{link[1]}</a>;
    if(part.startsWith("**")&&part.endsWith("**")) return <strong key={`${index}-${part}`}>{part.slice(2,-2)}</strong>;
    return part;
  });
}
