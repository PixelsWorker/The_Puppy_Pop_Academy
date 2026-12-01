import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-inner">
    <div className="footer-brand"><Link className="brand brand-light" href="/"><img className="brand-mascot" src="/branding/graduate-icon.webp" alt="" width="48" height="48" /><span className="brand-wordmark">THE PUPPY POP<small>ACADEMY</small></span></Link><p>Train Smarter. Bond Deeper.</p></div>
    <div className="footer-links"><div><b>Academy</b><Link href="/how-it-works">How It Works</Link><Link href="/features">Features</Link><Link href="/premium">Premium</Link></div><div><b>Learn</b><Link href="/training">Training Library</Link><Link href="/guides">Dog Training Guides</Link><Link href="/our-story/training-philosophy">Training Philosophy</Link></div><div><b>Explore</b><Link href="/about">About</Link><Link href="/our-story/meet-lux">Meet LUX</Link><Link href="/faqs">FAQs</Link></div></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} The Puppy Pop Academy</span><span className="demo-note">G00 design demo · Draft content for review</span></div></footer>;
}
