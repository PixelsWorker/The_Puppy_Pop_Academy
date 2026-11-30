"use client";

import Link from "next/link";
import { useState } from "react";

const nav = [
  ["How it works", "/how-it-works"],
  ["Features", "/features"],
  ["Training", "/training"],
  ["Guides", "/guides"],
  ["Premium", "/premium"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" href="/" aria-label="The Puppy Pop Academy home"><svg className="brand-paw" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="18" cy="17" rx="7" ry="10"/><ellipse cx="32" cy="12" rx="7" ry="10"/><ellipse cx="46" cy="17" rx="7" ry="10"/><ellipse cx="11" cy="31" rx="6" ry="8"/><path d="M32 27c-11 0-21 12-21 21 0 7 6 10 12 7 5-3 13-3 18 0 6 3 12 0 12-7 0-9-10-21-21-21Z"/></svg><span className="brand-wordmark">THE PUPPY POP<small>ACADEMY</small></span></Link>
    <button className="menu-toggle" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
    <nav id="primary-navigation" className={open ? "nav open" : "nav"} aria-label="Main navigation">
      {nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link className="button button-small" href="/go/app-store">Get the app</Link>
    </nav>
  </div></header>;
}
