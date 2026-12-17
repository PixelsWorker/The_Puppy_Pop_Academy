"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useMotionAllowed } from "@/components/motion/motion-preference";

type Phase = "idle" | "covering" | "covered" | "opening";
type Request = { href: string; path: string; sourceText: string; x: number; y: number; started: number };
type TransitionContextValue = { reportDestinationReady: (path: string, text: string, hasHeading: boolean) => void; active: boolean };
const TransitionContext = createContext<TransitionContextValue>({ reportDestinationReady: () => {}, active: false });
export function useRouteTransition() { return useContext(TransitionContext); }
export function usePageTransition() { return useContext(TransitionContext); }

const COVER_MS = 550;
const OPEN_MS = 500;
const WATCHDOG_MS = 6500;

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { allowed } = useMotionAllowed();
  const [phase, setPhase] = useState<Phase>("idle");
  const [origin, setOrigin] = useState({ x: 0, y: 0, size: 0 });
  const [openRadius, setOpenRadius] = useState(0);
  const request = useRef<Request | null>(null);
  const phaseRef = useRef<Phase>("idle");
  const openStarted = useRef(0);
  const raf = useRef(0);
  const watchdog = useRef<ReturnType<typeof setTimeout> | null>(null);
  const routeIssued = useRef(false);

  const changePhase = useCallback((next: Phase) => { phaseRef.current = next; setPhase(next); }, []);
  const clear = () => {
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = 0;
    if (watchdog.current) clearTimeout(watchdog.current);
    watchdog.current = null;
    request.current = null;
    routeIssued.current = false;
    document.documentElement.removeAttribute("data-route-reveal");
    changePhase("idle");
  };

  const reportDestinationReady = useCallback((path: string, text: string, hasHeading: boolean) => {
    const pending = request.current;
    if (!pending || phaseRef.current !== "covered" || !routeIssued.current) return;
    if ((path.replace(/\/$/, "") || "/") !== pending.path || !hasHeading || !text.trim() || text.trim() === pending.sourceText) return;
    openStarted.current = performance.now();
    setOpenRadius(0);
    document.documentElement.dataset.routeReveal = "true";
    changePhase("opening");
  }, [changePhase]);

  const issueRoute = () => {
    if (!request.current || routeIssued.current) return;
    routeIssued.current = true;
    const pending = request.current;
    try {
      router.push(pending.href);
    } catch {
      clear();
      window.location.assign(pending.href);
    }
  };

  useEffect(() => {
    if (phase !== "covering") return;
    const timer = setTimeout(() => {
      if (!request.current) return;
      changePhase("covered");
      issueRoute();
    }, COVER_MS + 120);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "opening") return;
    const tick = (now: number) => {
      const elapsed = Math.min(OPEN_MS, now - openStarted.current);
      const progress = elapsed / OPEN_MS;
      const eased = 1 - Math.pow(1 - progress, 3);
      const x = Math.min(window.innerWidth, Math.max(0, origin.x));
      const y = Math.min(window.innerHeight, Math.max(0, origin.y));
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      setOpenRadius(radius * eased);
      if (progress < 1) raf.current = requestAnimationFrame(tick);
      else clear();
    };
    raf.current = requestAnimationFrame(tick);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [phase, origin]);

  useEffect(() => {
    const onPopState = () => { if (phaseRef.current !== "idle") clear(); };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (phase !== "idle" && !allowed) {
      const pending = request.current;
      const hasIssuedRoute = routeIssued.current;
      clear();
      if (pending && !hasIssuedRoute) router.push(pending.href);
    }
  }, [allowed, phase, router]);

  useEffect(() => {
    if (phase === "idle") return;
    watchdog.current = setTimeout(clear, WATCHDOG_MS);
    return () => { if (watchdog.current) clearTimeout(watchdog.current); };
  }, [phase]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      // Before the App Router has committed its first route, leave links native.
      // This avoids dispatching a client navigation before Next has initialized.
      if (document.documentElement.dataset.routerReady !== "true") return;
      if (link.closest(".carousel-viewport")?.getAttribute("data-suppress-click") === "true") return;
      if (phaseRef.current !== "idle") {
        event.preventDefault(); return;
      }
      if (!allowed || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === pathname) return;
      event.preventDefault();
      const rect = link.getBoundingClientRect();
      const keyboardActivation = event.detail === 0;
      const x = keyboardActivation ? rect.left + rect.width / 2 : Math.min(innerWidth, Math.max(0, event.clientX));
      const y = keyboardActivation ? rect.top + rect.height / 2 : Math.min(innerHeight, Math.max(0, event.clientY));
      const size = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 2 + 8;
      request.current = { href: `${url.pathname}${url.search}${url.hash}`, path: url.pathname.replace(/\/$/, "") || "/", sourceText: document.querySelector("#main")?.textContent?.trim() || "", x, y, started: performance.now() };
      setOrigin({ x, y, size }); setOpenRadius(0); routeIssued.current = false;
      try { router.prefetch(`${url.pathname}${url.search}`); } catch { /* Navigation still works without prefetch. */ }
      changePhase("covering");
      watchdog.current = setTimeout(clear, WATCHDOG_MS);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [allowed, pathname, router]);

  useLayoutEffect(() => {
    if (phase === "idle") return;
    const x = Math.min(innerWidth, Math.max(0, origin.x));
    const y = Math.min(innerHeight, Math.max(0, origin.y));
    const size = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 2 + 8;
    setOrigin((old) => ({ ...old, x, y, size }));
  }, [phase, origin.x, origin.y]);

  useEffect(() => {
    const resize = () => {
      if (phaseRef.current === "idle" || !request.current) return;
      const pending = request.current;
      pending.x = Math.min(innerWidth, Math.max(0, pending.x));
      pending.y = Math.min(innerHeight, Math.max(0, pending.y));
      const size = Math.hypot(Math.max(pending.x, innerWidth - pending.x), Math.max(pending.y, innerHeight - pending.y)) * 2 + 8;
      setOrigin({ x: pending.x, y: pending.y, size });
    };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const style = { "--origin-x": `${origin.x}px`, "--origin-y": `${origin.y}px`, "--circle-size": `${origin.size}px`, "--opening-radius": `${openRadius}px` } as React.CSSProperties;
  const contextValue = useMemo(() => ({ reportDestinationReady, active: phase !== "idle" }), [reportDestinationReady, phase]);
  return <TransitionContext.Provider value={contextValue}>
    {children}
    {phase !== "idle" && <div className={`route-wipe route-wipe--${phase}`} style={style} aria-hidden="true" data-transition-phase={phase}>
      {phase === "covering" && <span className="route-wipe-circle" onAnimationEnd={(event) => { if (event.animationName === "wipe-cover" && phaseRef.current === "covering") { changePhase("covered"); issueRoute(); } }} />}
    </div>}
  </TransitionContext.Provider>;
}

export function RouteContentReady() {
  const pathname = usePathname();
  const { reportDestinationReady } = useRouteTransition();
  useLayoutEffect(() => {
    const main = document.querySelector("#main");
    if (!main) return;
    document.documentElement.dataset.routerReady = "true";
    const report = () => reportDestinationReady(pathname, main.textContent || "", Boolean(main.querySelector("h1")));
    report();
    const observer = new MutationObserver(report);
    observer.observe(main, { childList: true, subtree: true, characterData: true });
    return () => {
      observer.disconnect();
      document.documentElement.removeAttribute("data-router-ready");
    };
  }, [pathname, reportDestinationReady]);
  return null;
}
