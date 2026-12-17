"use client";

import { useState } from "react";
import { ActiveNavLink } from "@/components/motion/active-nav-link";
import { AcademyIcon } from "@/components/icons/fa-icon";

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
    <header className="site-header sticky top-0 z-40 border-b border-[#B99A59]/25 bg-[#043D30]/95 backdrop-blur-md">
      <div className="header-inner mx-auto flex min-h-[76px] w-full max-w-[1440px] items-center justify-between gap-5 px-5 py-3 sm:px-8 lg:px-12 xl:px-[72px]">
        <ActiveNavLink
          className="brand"
          href="/"
          highlightActive={false}
          aria-label="The Puppy Pop Academy home"
          onClick={() => setOpen(false)}
        >
          <img
            className="brand-mascot size-12 rounded-full object-contain sm:size-[58px]"
            src="/branding/academy-mark.webp"
            alt=""
            width="58"
            height="58"
          />
          <span className="brand-wordmark whitespace-nowrap">
            THE PUPPY POP
            <small>ACADEMY</small>
          </span>
        </ActiveNavLink>
        <button
          className="menu-toggle shrink-0 whitespace-nowrap"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <AcademyIcon name={open ? "xmark" : "bars"} className="size-4" />
        </button>
        <nav id="primary-navigation" className={open ? "nav open" : "nav"} aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <ActiveNavLink key={href} href={href} className="whitespace-nowrap" onClick={() => setOpen(false)}>
              {label}
            </ActiveNavLink>
          ))}
          <ActiveNavLink
            className="button button-small header-cta group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-[18px] py-2.5 transition-transform duration-200 hover:-translate-y-0.5"
            href="/go/app-store"
            onClick={() => setOpen(false)}
          >
            <span>Get the app</span>
            <AcademyIcon
              name="arrowUpRight"
              className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </ActiveNavLink>
        </nav>
      </div>
    </header>
  );
}
