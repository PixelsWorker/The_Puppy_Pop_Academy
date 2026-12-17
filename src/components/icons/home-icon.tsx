import { AcademyIcon } from "@/components/icons/fa-icon";

export type HomeIconName = "paw" | "bone" | "book" | "heart" | "arrow";

const iconMap: Record<HomeIconName, Parameters<typeof AcademyIcon>[0]["name"]> = {
  paw: "paw",
  bone: "bone",
  book: "book",
  heart: "heart",
  arrow: "arrowRight",
};

interface HomeIconProps {
  name: HomeIconName;
  className?: string;
}

export function HomeIcon({ name, className }: HomeIconProps) {
  return <AcademyIcon name={iconMap[name]} className={className ?? "size-4"} />;
}
