"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ComponentProps, type MouseEvent } from "react";
import { getNavMatch } from "@/lib/nav-active";
import { useMotionAllowed } from "@/components/motion/motion-preference";

type ActiveNavLinkProps = ComponentProps<typeof Link> & {
  href: string;
  highlightActive?: boolean;
};

export function ActiveNavLink({
  href,
  highlightActive = true,
  onClick,
  className,
  children,
  ...rest
}: ActiveNavLinkProps) {
  const pathname = usePathname();
  const { allowed } = useMotionAllowed();
  const { isActive, isExact } = getNavMatch(pathname, href);
  const [shaking, setShaking] = useState(false);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const triggerShake = () => {
    if (!allowed) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);

    setShaking(false);
    rafRef.current = window.requestAnimationFrame(() => {
      setShaking(true);
      timerRef.current = window.setTimeout(() => {
        setShaking(false);
      }, 450);
    });
  };

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isExact) {
      event.preventDefault();
      onClick?.(event);
      if (window.scrollY > 40) {
        window.scrollTo({ top: 0, behavior: allowed ? "smooth" : "auto" });
      } else {
        triggerShake();
      }
      return;
    }
    onClick?.(event);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      aria-current={isExact ? "page" : undefined}
      data-active={highlightActive && isActive ? "true" : undefined}
      data-shaking={shaking ? "true" : undefined}
      className={className}
      {...rest}
    >
      {children}
    </Link>
  );
}
