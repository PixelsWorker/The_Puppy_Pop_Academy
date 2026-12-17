"use client";

import { motion, AnimatePresence } from "motion/react";
import { useMotionAllowed } from "@/components/motion/motion-preference";

export interface PhoneScreenData {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  badge?: string;
}

interface PhoneShowcaseProps {
  screen: PhoneScreenData;
  stepKey: string | number;
  caption?: string;
}

/**
 * Interactive Academy phone preview frame with a clearly labelled
 * demo placeholder until genuine release screenshots are supplied.
 */
export function PhoneShowcase({ screen, stepKey, caption }: PhoneShowcaseProps) {
  const { allowed } = useMotionAllowed();

  return (
    <div className="phone-showcase" role="img" aria-label={`Demo preview: ${screen.title}`}>
      <div className="phone-device">
        <div className="phone-notch" aria-hidden="true" />
        <div className="phone-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={stepKey}
              className="phone-screen-inner"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              exit={allowed ? { opacity: 0, y: -8 } : undefined}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {screen.badge && <span className="phone-badge">{screen.badge}</span>}
              <span className="phone-label">{screen.eyebrow}</span>
              <strong className="phone-title">{screen.title}</strong>
              <p className="phone-subtitle">{screen.subtitle}</p>
              <span className="phone-paw" aria-hidden="true">✳</span>
              <span className="phone-button">{screen.ctaLabel}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      {caption && <span className="placeholder-caption">{caption}</span>}
    </div>
  );
}
