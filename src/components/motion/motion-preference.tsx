"use client";

import { createContext, useContext, useLayoutEffect, useState } from "react";
import { MotionConfig } from "motion/react";

type MotionPreference = { allowed: boolean; forced: boolean; reset: () => void };
const storageKey = "tppa-motion";
const resetEvent = "tppa-motion-preference-reset";

export function resetMotionPreference() {
  if (typeof window === "undefined") return;
  try { window.sessionStorage.removeItem(storageKey); } catch { /* Storage may be disabled by the browser. */ }
  const url = new URL(window.location.href);
  url.searchParams.delete("motion");
  window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  window.dispatchEvent(new Event(resetEvent));
}

const MotionPreferenceContext = createContext<MotionPreference>({ allowed: true, forced: false, reset: resetMotionPreference });

export function useMotionAllowed() {
  return useContext(MotionPreferenceContext);
}

function getForcedPreference() {
  const params = new URLSearchParams(window.location.search);
  const motionQuery = params.get("motion");
  if (motionQuery === "system" || motionQuery === "reset") {
    try { window.sessionStorage.removeItem(storageKey); } catch { /* Storage may be disabled by the browser. */ }
    params.delete("motion");
    const query = params.toString();
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`);
    return false;
  }
  if (motionQuery === "full") {
    try { window.sessionStorage.setItem(storageKey, "full"); } catch { /* The query still forces motion for this page session. */ }
    return true;
  }
  try { return window.sessionStorage.getItem(storageKey) === "full"; }
  catch { return false; }
}

export function MotionPreferenceProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreference] = useState<MotionPreference>({ allowed: true, forced: false, reset: resetMotionPreference });

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const forced = getForcedPreference();
      const allowed = forced || !media.matches;
      document.documentElement.dataset.motion = forced ? "full" : "user";
      document.documentElement.dataset.motionAllowed = String(allowed);
      setPreference({ allowed, forced, reset: resetMotionPreference });
    };

    sync();
    media.addEventListener("change", sync);
    window.addEventListener("popstate", sync);
    window.addEventListener(resetEvent, sync);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("popstate", sync);
      window.removeEventListener(resetEvent, sync);
    };
  }, []);

  return (
    <MotionPreferenceContext.Provider value={preference}>
      <MotionConfig reducedMotion={preference.forced ? "never" : "user"}>{children}</MotionConfig>
    </MotionPreferenceContext.Provider>
  );
}
