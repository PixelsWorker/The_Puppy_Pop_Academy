"use client";

import { ActiveNavLink } from "@/components/motion/active-nav-link";

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-inner flex justify-between gap-[50px] pb-10 max-[800px]:flex-col">
    <div className="footer-brand"><ActiveNavLink className="brand brand-light" href="/" highlightActive={false}><img className="brand-mascot" src="/branding/academy-mark.webp" alt="" width="72" height="72" /><span className="brand-wordmark">THE PUPPY POP<small>ACADEMY</small></span></ActiveNavLink><p>Train Smarter. Bond Deeper.</p><span className="footer-signoff">A little more joy in every lesson.</span></div>
    <div className="footer-links"><div><b className="text-academy-gold">The Academy</b><ActiveNavLink href="/how-it-works">How It Works</ActiveNavLink><ActiveNavLink href="/features">Features</ActiveNavLink><ActiveNavLink href="/premium">Premium</ActiveNavLink></div><div><b className="text-academy-gold">Keep learning</b><ActiveNavLink href="/training">Training Library</ActiveNavLink><ActiveNavLink href="/guides">Dog Training Guides</ActiveNavLink><ActiveNavLink href="/our-story/training-philosophy">Training Philosophy</ActiveNavLink></div><div><b className="text-academy-gold">Good to know</b><ActiveNavLink href="/about">About</ActiveNavLink><ActiveNavLink href="/our-story/meet-lux">Meet LUX</ActiveNavLink><ActiveNavLink href="/faqs">FAQs</ActiveNavLink><ActiveNavLink href="/support">Support</ActiveNavLink></div></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} The Puppy Pop Academy</span><span className="demo-note">G00 design demo · Draft content for review</span></div></footer>;
}
