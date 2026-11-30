import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-inner">
    <div className="footer-brand"><Link className="brand brand-light" href="/"><svg className="brand-paw" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="18" cy="17" rx="7" ry="10"/><ellipse cx="32" cy="12" rx="7" ry="10"/><ellipse cx="46" cy="17" rx="7" ry="10"/><ellipse cx="11" cy="31" rx="6" ry="8"/><path d="M32 27c-11 0-21 12-21 21 0 7 6 10 12 7 5-3 13-3 18 0 6 3 12 0 12-7 0-9-10-21-21-21Z"/></svg><span className="brand-wordmark">THE PUPPY POP<small>ACADEMY</small></span></Link><p>Train Smarter. Bond Deeper.</p></div>
    <div className="footer-links"><div><b>Academy</b><Link href="/how-it-works">How It Works</Link><Link href="/features">Features</Link><Link href="/premium">Premium</Link></div><div><b>Learn</b><Link href="/training">Training Library</Link><Link href="/guides">Dog Training Guides</Link><Link href="/our-story/training-philosophy">Training Philosophy</Link></div><div><b>Explore</b><Link href="/about">About</Link><Link href="/our-story/meet-lux">Meet LUX</Link><Link href="/faqs">FAQs</Link></div></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} The Puppy Pop Academy</span><span className="demo-note">G00 design demo · Draft content for review</span></div></footer>;
}
