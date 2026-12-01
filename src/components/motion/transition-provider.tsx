"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type TransitionContextValue = { navigate: (href: string, x: number, y: number) => boolean; active: boolean };
const TransitionContext = createContext<TransitionContextValue | null>(null);
export function usePageTransition() { return useContext(TransitionContext); }
const normalize = (path: string) => path.replace(/\/+$/, "") || "/";
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "expanding" | "covered" | "revealing">("idle");
  const [origin, setOrigin] = useState({ x: 0, y: 0, size: 0 });
  const target = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reset = useCallback(() => { if (timer.current) clearTimeout(timer.current); target.current = null; setPhase("idle"); }, []);
  const navigate = useCallback((href: string, x: number, y: number) => {
    if ((document.documentElement.dataset.motion !== "full" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) || phase !== "idle" || normalize(new URL(href, location.href).pathname) === normalize(pathname)) return false;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    target.current = href; setOrigin({ x, y, size: radius * 2 + 8 }); setPhase("expanding");
    timer.current = setTimeout(reset, 5000);
    return true;
  }, [pathname, phase, reset]);
  useEffect(() => {
    if (phase === "covered" && target.current && normalize(pathname) === normalize(new URL(target.current, location.href).pathname)) setPhase("revealing");
  }, [pathname, phase]);
  useEffect(() => {
    if (new URLSearchParams(location.search).get("motion") === "full") sessionStorage.setItem("tppa-motion", "full");
    if (sessionStorage.getItem("tppa-motion") === "full") document.documentElement.dataset.motion = "full";
  }, []);
  useEffect(() => {
    let start: { x: number; y: number } | null = null;
    let dragged = false;
    const down = (e: PointerEvent) => { start = { x: e.clientX, y: e.clientY }; dragged = false; };
    const move = (e: PointerEvent) => { if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) >= 8) dragged = true; const card = e.target instanceof Element ? e.target.closest<HTMLElement>(".page-card") : null; if (card) { const r = card.getBoundingClientRect(); card.style.setProperty("--mx", `${e.clientX-r.left}px`); card.style.setProperty("--my", `${e.clientY-r.top}px`); } };
    const click = (e: MouseEvent) => {
      const anchor = e.target instanceof Element ? e.target.closest("a[href]") as HTMLAnchorElement | null : null;
      if (!anchor || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;
      if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; return; }
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
      const rect = anchor.getBoundingClientRect();
      if (navigate(url.pathname + url.search + url.hash, Math.max(0, Math.min(innerWidth, rect.left + rect.width / 2)), Math.max(0, Math.min(innerHeight, rect.bottom + 20)))) { e.preventDefault(); e.stopPropagation(); }
    };
    document.addEventListener("pointerdown", down, true); document.addEventListener("pointermove", move, true); document.addEventListener("click", click, true);
    return () => { document.removeEventListener("pointerdown", down, true); document.removeEventListener("pointermove", move, true); document.removeEventListener("click", click, true); };
  }, [navigate]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return <TransitionContext.Provider value={{ navigate, active: phase !== "idle" }}>{children}{phase !== "idle" && <div className={`route-wipe route-wipe--${phase}`} aria-hidden="true" onAnimationEnd={(event) => { if (event.target !== event.currentTarget.firstChild && event.target !== event.currentTarget) return; if (phase === "expanding" && target.current) { setPhase("covered"); router.push(target.current); } else if (phase === "revealing") reset(); }}><div className="route-wipe-circle" style={{ left: origin.x, top: origin.y, width: origin.size, height: origin.size }} /></div>}</TransitionContext.Provider>;
}
