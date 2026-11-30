import Link from "next/link";

export function DownloadActions() {
  return <div className="download-actions"><Link className="store-badge" href="/go/app-store"><span className="store-symbol">●</span><span><small>PREVIEW ONLY</small>App Store link</span></Link><Link className="store-badge" href="/go/google-play"><span className="play-symbol">▶</span><span><small>PREVIEW ONLY</small>Google Play link</span></Link></div>;
}
