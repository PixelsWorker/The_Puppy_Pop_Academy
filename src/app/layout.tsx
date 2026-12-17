import type { Metadata } from "next";
import localFont from "next/font/local";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TransitionProvider } from "@/components/motion/transition-provider";
import { MotionPreferenceProvider } from "@/components/motion/motion-preference";
import { RouteContentReady } from "@/components/motion/transition-provider";
import { CustomCursor } from "@/components/motion/custom-cursor";
import "./globals.css";

config.autoAddCss = false;

const fraunces = localFont({
  src: "./fonts/Fraunces-Variable.ttf",
  variable: "--font-fraunces",
  display: "swap",
  weight: "100 900",
});

const dmSans = localFont({
  src: "./fonts/DM-Sans-Variable.ttf",
  variable: "--font-dm-sans",
  display: "swap",
  weight: "100 1000",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thepuppypopacademy.com"),
  title: { default: "The Puppy Pop Academy | Train Smarter. Bond Deeper.", template: "%s | The Puppy Pop Academy" },
  description: "Explore practical, reward-based dog training and the Puppy Pop Academy app.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body>
        <MotionPreferenceProvider>
          <TransitionProvider>
            <CustomCursor />
            <a className="skip-link" href="#main">Skip to content</a>
            <SiteHeader />
            <main id="main"><RouteContentReady />{children}</main>
            <SiteFooter />
          </TransitionProvider>
        </MotionPreferenceProvider>
      </body>
    </html>
  );
}
