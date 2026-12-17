import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TransitionProvider } from "@/components/motion/transition-provider";
import { MotionPreferenceProvider } from "@/components/motion/motion-preference";
import { RouteContentReady } from "@/components/motion/transition-provider";
import { CustomCursor } from "@/components/motion/custom-cursor";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thepuppypopacademy.com"),
  title: { default: "The Puppy Pop Academy | Train Smarter. Bond Deeper.", template: "%s | The Puppy Pop Academy" },
  description: "Explore practical, reward-based dog training and the Puppy Pop Academy app.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body><MotionPreferenceProvider><TransitionProvider><CustomCursor /><a className="skip-link" href="#main">Skip to content</a><div className="demo-banner">Design preview · Content and app details are under review</div><SiteHeader /><main id="main"><RouteContentReady />{children}</main><SiteFooter /></TransitionProvider></MotionPreferenceProvider></body></html>;
}
