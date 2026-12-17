import type { HTMLAttributes } from "react";

type BadgeTone = "gold" | "green" | "paper";

const toneClasses: Record<BadgeTone, string> = {
  gold: "border border-[#b99a59]/45 bg-[#f0e5c9] text-[#604b1e]",
  green: "border border-[#075b45]/15 bg-[#e5eee7] text-[#075b45]",
  paper: "border border-white/40 bg-white/90 text-[#043d30]",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ className, tone = "gold", ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={["inline-flex w-fit items-center rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em]", toneClasses[tone], className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
