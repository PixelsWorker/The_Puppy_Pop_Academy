export type ButtonVariant = "primary" | "gold" | "outline" | "text";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-[#075b45] text-white shadow-[0_12px_28px_rgba(4,61,48,.18)] hover:bg-[#043d30]",
  gold: "bg-[#b99a59] text-[#142b55] shadow-[0_12px_28px_rgba(4,61,48,.16)] hover:bg-[#c9aa69]",
  outline: "border border-[#075b45]/25 bg-white/80 text-[#075b45] hover:border-[#075b45] hover:bg-white",
  text: "bg-transparent text-[#075b45] hover:bg-[#075b45]/5",
};

export function buttonVariants(variant: ButtonVariant = "primary") {
  return `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-bold no-underline transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b27c31] ${variants[variant]}`;
}
