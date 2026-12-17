"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { usePageTransition } from "./transition-provider";
import { useMotionAllowed } from "./motion-preference";
export function CustomCursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 320, damping: 28 }), sy = useSpring(y, { stiffness: 320, damping: 28 });
  const [visible, setVisible] = useState(false);
  const transition = usePageTransition();
  const { allowed } = useMotionAllowed();
  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const move = (event: MouseEvent) => { if (!allowed || !media.matches) { setVisible(false); return; } x.set(event.clientX - 18); y.set(event.clientY - 18); setVisible(!(event.target instanceof Element && !!event.target.closest('a,button,summary,input,textarea,select,[role="button"],.page-card,.tool-card,.bento-card,.home-feature-card,.home-training-card'))); };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move); document.addEventListener("mouseleave", leave);
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseleave", leave); };
  }, [allowed, x, y]);
  return <motion.div aria-hidden="true" className="custom-cursor" style={{ x: sx, y: sy }} animate={{ opacity: visible && !transition?.active ? 1 : 0, scale: visible && !transition?.active ? 1 : 0 }} />;
}
