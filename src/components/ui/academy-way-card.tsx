"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useMotionAllowed } from "@/components/motion/motion-preference";

export interface AcademyPrincipleGroup {
  readonly label: string;
  readonly tone: "always" | "never";
  readonly items: readonly string[];
}

interface AcademyWayCardProps {
  principles: readonly AcademyPrincipleGroup[];
}

const CARD_EASE = [0.22, 1, 0.36, 1] as const;

export function AcademyWayCard({ principles }: AcademyWayCardProps) {
  const prefersReduced = useReducedMotion();
  const { allowed } = useMotionAllowed();
  const shouldAnimate = allowed && !prefersReduced;

  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const isActive = isHovered || isFocused;

  return (
    <motion.div
      role="region"
      aria-label="The Academy Way training principles"
      tabIndex={0}
      data-card-state={isActive ? "active" : "idle"}
      data-motion-active={shouldAnimate ? "true" : "false"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      animate={
        shouldAnimate
          ? {
              y: isActive ? -4 : 0,
              boxShadow: isActive
                ? "0 26px 60px rgba(4, 61, 48, 0.15)"
                : "0 20px 50px rgba(4, 61, 48, 0.08)",
            }
          : { y: 0 }
      }
      transition={{ duration: 0.32, ease: CARD_EASE }}
      className={`relative mx-auto w-full max-w-[540px] overflow-hidden rounded-[28px] border bg-white p-7 pb-9 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B45] sm:p-9 sm:pb-10 lg:mx-0 ${
        isActive ? "border-[#B99A59]/55" : "border-[#E4E2D9]"
      } ${!shouldAnimate ? "shadow-[0_20px_50px_rgba(4,61,48,0.08)]" : ""}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <span className="block text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#7A6332]">
            The Academy Way
          </span>
          <blockquote className="m-0 mt-4 max-w-[15ch] font-home-serif text-[1.7rem] font-semibold leading-[1.18] tracking-[-0.025em] text-[#142B55] sm:text-[2rem]">
            “Confidence grows faster than compliance.”
          </blockquote>
        </div>

        {/* Outer ring handles spring pop on hover/focus; inner layer handles idle breathing */}
        <motion.div
          animate={
            shouldAnimate
              ? {
                  scale: isActive ? 1.1 : 1,
                  rotate: isActive ? 8 : 0,
                }
              : { scale: 1, rotate: 0 }
          }
          transition={{ type: "spring", stiffness: 320, damping: 20, mass: 0.8 }}
          className="relative shrink-0 rounded-full"
        >
          <motion.div
            animate={
              !shouldAnimate
                ? {
                    y: 0,
                    rotate: 0,
                    boxShadow: isActive
                      ? "0 0 0 2px rgba(185, 154, 89, 0.7), 0 4px 12px rgba(185, 154, 89, 0.2)"
                      : "0 0 0 1px rgba(185, 154, 89, 0.35), 0 1px 2px rgba(4, 61, 48, 0.05)",
                  }
                : isActive
                  ? {
                      y: 0,
                      rotate: 0,
                      boxShadow:
                        "0 0 0 2px rgba(185, 154, 89, 0.78), 0 8px 20px rgba(185, 154, 89, 0.3)",
                    }
                  : {
                      y: [0, -3, 0],
                      rotate: [-1.5, 1.5, -1.5],
                      boxShadow: [
                        "0 0 0 1px rgba(185, 154, 89, 0.35), 0 1px 3px rgba(4, 61, 48, 0.06)",
                        "0 0 14px 2px rgba(185, 154, 89, 0.45), 0 2px 6px rgba(185, 154, 89, 0.16)",
                        "0 0 0 1px rgba(185, 154, 89, 0.35), 0 1px 3px rgba(4, 61, 48, 0.06)",
                      ],
                    }
            }
            transition={
              !shouldAnimate
                ? { duration: 0.2 }
                : isActive
                  ? { duration: 0.24, ease: "easeOut" }
                  : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
            }
            className="rounded-full"
          >
            <img
              src="/branding/academy-mark.webp"
              alt="The Puppy Pop Academy crest"
              width={60}
              height={60}
              className="block size-[60px] rounded-full object-cover opacity-100"
            />
          </motion.div>
        </motion.div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#E4E2D9]/90 pt-6 sm:grid-cols-2 sm:gap-8">
        {principles.map((group) => {
          const isAlways = group.tone === "always";
          const isNever = group.tone === "never";

          return (
            <motion.div
              key={group.label}
              animate={{
                opacity: isNever && isActive ? 0.55 : 1,
              }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <h3 className="m-0 mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#142B55]">
                <span
                  aria-hidden="true"
                  className={
                    isAlways
                      ? `size-2 rounded-full transition-colors duration-200 ${
                          isActive ? "bg-[#098061]" : "bg-[#075B45]"
                        }`
                      : "h-[2px] w-2 rounded-full bg-[#8D7D63]"
                  }
                />
                {group.label}
              </h3>
              <ul className="m-0 list-none space-y-2 p-0">
                {group.items.map((item, idx) => (
                  <motion.li
                    key={item}
                    animate={{
                      x: shouldAnimate && isAlways && isActive ? 3 : 0,
                    }}
                    transition={{
                      duration: 0.26,
                      delay: isAlways && isActive ? idx * 0.03 : 0,
                      ease: CARD_EASE,
                    }}
                    className={`flex items-start gap-2.5 text-sm leading-5 transition-colors duration-200 ${
                      isAlways && isActive ? "text-[#142B55]" : "text-[#4D554F]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={
                        isAlways
                          ? `mt-[7px] size-1.5 shrink-0 rounded-full transition-all duration-200 ${
                              isActive
                                ? "bg-[#098061] shadow-[0_0_0_3px_rgba(7,91,69,0.14)]"
                                : "bg-[#075B45]/60"
                            }`
                          : "mt-[9px] h-[1.5px] w-1.5 shrink-0 rounded-full bg-[#8D7D63]/75"
                      }
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-1 overflow-hidden transition-colors duration-300 ${
          isActive ? "bg-[#B99A59]/70" : "bg-[#B99A59]/45"
        }`}
      >
        {shouldAnimate && (
          <motion.span
            initial={{ x: "-120%" }}
            animate={{ x: ["-120%", "340%"] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatDelay: 0.6,
              ease: "easeInOut",
            }}
            className="block h-full w-1/3 bg-gradient-to-r from-transparent via-[#FFF6DE]/90 to-transparent"
          />
        )}
      </div>
    </motion.div>
  );
}
