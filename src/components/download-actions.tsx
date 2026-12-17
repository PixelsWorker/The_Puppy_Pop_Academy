import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faApple, faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import { faQrcode } from "@fortawesome/free-solid-svg-icons";

interface DownloadActionsProps {
  align?: "start" | "center";
  showQr?: boolean;
  className?: string;
}

function AcademyQrCode() {
  return (
    <div className="download-qr-block">
      <div className="download-qr-frame" aria-hidden="true">
        <FontAwesomeIcon icon={faQrcode} aria-hidden="true" className="download-qr-svg size-7 text-[#043D30]" />
      </div>
      <div className="download-qr-copy">
        <span className="download-qr-kicker">Scan to download</span>
        <strong className="download-qr-title">iOS &amp; Android app</strong>
        <span className="download-qr-note">Store listing preview</span>
      </div>
    </div>
  );
}

export function DownloadActions({ align = "start", showQr = true, className }: DownloadActionsProps) {
  return (
    <div className={["download-actions-shell", align === "center" ? "download-actions-shell--center" : "", className].filter(Boolean).join(" ")}>
      {showQr && <AcademyQrCode />}
      <div className="download-actions grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap">
        <Link className="store-badge whitespace-nowrap" href="/go/app-store">
          <FontAwesomeIcon icon={faApple} aria-hidden="true" className="store-svg-icon size-5" />
          <span>
            <small>Preview only</small>
            App Store
          </span>
        </Link>
        <Link className="store-badge whitespace-nowrap" href="/go/google-play">
          <FontAwesomeIcon icon={faGooglePlay} aria-hidden="true" className="store-svg-icon play-svg-icon size-5" />
          <span>
            <small>Preview only</small>
            Google Play
          </span>
        </Link>
      </div>
    </div>
  );
}
