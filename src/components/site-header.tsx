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
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="The Puppy Pop Academy home">
          <img className="brand-mascot" src="/branding/academy-mark.webp" alt="" width="48" height="48" />
          <span className="brand-wordmark">THE PUPPY POP<small>ACADEMY</small></span>
        </Link>
        <button className="menu-toggle" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
          <span>{open ? "Close" : "Menu"}</span><span className="menu-toggle-lines" aria-hidden="true"><i /><i /></span>
        </button>
        <nav id="primary-navigation" className={open ? "nav open" : "nav"} aria-label="Main navigation">
          {nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link className="button button-small" href="/go/app-store">Get the app <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
