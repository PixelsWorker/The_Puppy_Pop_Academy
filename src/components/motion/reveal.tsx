"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useMotionAllowed } from "./motion-preference";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Progressive-enhancement scroll reveal.
 * Uses initial={false} so SSR/no-JS content is always visible,
 * while hydrated clients get a subtle entrance transition.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const { allowed } = useMotionAllowed();

  if (!allowed) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
