import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faArrowLeft,
  faArrowRight,
  faBars,
  faBone,
  faBookOpen,
  faBullseye,
  faCamera,
  faChartLine,
  faCheck,
  faChevronDown,
  faCircleInfo,
  faClock,
  faHeadset,
  faHeart,
  faHouse,
  faMoon,
  faPaw,
  faPlus,
  faQrcode,
  faShoePrints,
  faStar,
  faUpRightFromSquare,
  faVideo,
  faWandMagicSparkles,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faApple, faGooglePlay } from "@fortawesome/free-brands-svg-icons";

export const academyIcons = {
  arrowRight: faArrowRight,
  arrowLeft: faArrowLeft,
  arrowUpRight: faUpRightFromSquare,
  bars: faBars,
  bone: faBone,
  book: faBookOpen,
  bullseye: faBullseye,
  camera: faCamera,
  chart: faChartLine,
  check: faCheck,
  chevronDown: faChevronDown,
  clock: faClock,
  headset: faHeadset,
  heart: faHeart,
  house: faHouse,
  info: faCircleInfo,
  moon: faMoon,
  paw: faPaw,
  plus: faPlus,
  qrcode: faQrcode,
  shoePrints: faShoePrints,
  sparkles: faWandMagicSparkles,
  star: faStar,
  video: faVideo,
  xmark: faXmark,
  apple: faApple,
  googlePlay: faGooglePlay,
} as const satisfies Record<string, IconDefinition>;

export type AcademyIconName = keyof typeof academyIcons;

interface AcademyIconProps {
  name: AcademyIconName;
  className?: string;
}

export function AcademyIcon({ name, className = "size-4" }: AcademyIconProps) {
  return (
    <FontAwesomeIcon
      icon={academyIcons[name]}
      aria-hidden="true"
      className={className}
    />
  );
}
