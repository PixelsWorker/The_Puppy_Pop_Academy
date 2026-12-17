"use client";

import type { CSSProperties, ReactNode } from "react";
import { useRef, useState } from "react";
import { TransitionLink } from "@/components/motion/transition-link";
import { useMotionAllowed } from "@/components/motion/motion-preference";
import { pickCardHoverTilt, type TiltSign } from "@/lib/card-tilt";

interface TiltLinkCardProps {
  href: string;
  index: number;
  className?: string;
  children: ReactNode;
}

export function TiltLinkCard({ href, index, className, children }: TiltLinkCardProps) {
  const { allowed } = useMotionAllowed();
  const initialSign: TiltSign = index % 2 === 0 ? 1 : -1;
  const lastSignRef = useRef<TiltSign>(initialSign);
  const [tiltDeg, setTiltDeg] = useState<number>(initialSign * 2);

  const randomizeTilt = () => {
    if (!allowed) return;
    const next = pickCardHoverTilt(Math.random(), Math.random(), lastSignRef.current);
    lastSignRef.current = next.sign;
    setTiltDeg(next.angleDeg);
  };

  return (
    <TransitionLink
      href={href}
      onMouseEnter={randomizeTilt}
      onFocus={randomizeTilt}
      data-tilt-deg={allowed ? tiltDeg : 0}
      style={{ "--hover-tilt": `${allowed ? tiltDeg : 0}deg` } as CSSProperties}
      className={`tilt-link-card group block h-full rounded-[28px] text-inherit no-underline ${className ?? ""}`}
    >
      {children}
    </TransitionLink>
  );
}
