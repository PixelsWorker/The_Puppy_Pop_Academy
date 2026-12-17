import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DownloadActions } from "@/components/download-actions";
import { DetailPage } from "@/components/content/detail-page";
import { HorizontalTiltCarousel } from "@/components/horizontal-tilt-carousel";
import { PageCard } from "@/components/page-card";
import { Walkthrough, type WalkthroughStep } from "@/components/how-it-works/walkthrough";
import { goals, indexes, pages } from "@/content/pages";
import { longform, type ArticleDetail } from "@/content/longform";
import { ContentBlocks, renderSourceText } from "@/components/content/detail-page";
import { AcademyIcon } from "@/components/icons/fa-icon";



export function generateStaticParams() {
  const paths = [...pages, ...indexes, { path: "/go/app-store" }, { path: "/go/google-play" }, { path: "/our-story/meet-lux" }, { path: "/our-story/training-philosophy" }, { path: "/training/calm-behaviour" }].map((item) => item.path);
  return [...new Set(paths)].map((path) => ({ slug: path.slice(1).split("/") }));
}

export const dynamicParams = false;

const routeAliases: Record<string, string> = { "/our-story/meet-lux": "/meet-lux", "/our-story/training-philosophy": "/training-philosophy", "/training/calm-behaviour": "/training/behaviour-and-calmness" };
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params; const requestedPath = `/${slug.join("/")}`; const path = routeAliases[requestedPath] ?? requestedPath;
  const entry = [...pages, ...indexes].find((item) => item.path === path); const detail = longform[path];
  if (path.startsWith("/go/")) return { title: { absolute: "Download links pending verification" }, robots: { index: false, follow: false } };
  if (!entry) return {};
  const title = (entry as typeof entry & { seoTitle?: string }).seoTitle ?? entry.title;
  const description = (entry as typeof entry & { seoDescription?: string }).seoDescription ?? entry.summary;
  return { title: { absolute: title }, description, alternates: { canonical: path } };
}

export default async function ContentRoute({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const requestedPath = `/${slug.join("/")}`;
  const path = routeAliases[requestedPath] ?? requestedPath;
  const page = pages.find((item) => item.path === path);
  const index = indexes.find((item) => item.path === path);
  if (path.startsWith("/go/")) return <section className="section section-narrow placeholder-page"><span className="eyebrow">Demo placeholder</span><h1>Store listing not verified yet</h1><p>This button is shown for design review only. It will be connected after the official Academy listing is confirmed.</p><Link className="button" href="/how-it-works">Back to How It Works</Link></section>;
  if (!page && !index) notFound();
  if (path === "/how-it-works") return <HowItWorks page={page!} detail={longform[path]} />;

  const detail = longform[path];
  if (page && !index) return <DetailPage page={page} detail={detail ?? { sections: [] }} />;

  const entry = page ?? index!;
  const indexPages = index ? pages.filter((item) => item.group === index.group && item.path !== index.path) : [];
  const carouselIndex = ["/features", "/training", "/premium"].includes(path);
  const browseIntro: Record<string, { eyebrow: string; heading: string; body: string }> = {
    "/features": { eyebrow: "Explore the Academy", heading: "Find a tool for your next session.", body: "See how lessons, coaching and progress tools can support different moments in your training routine." },
    "/training": { eyebrow: "Choose a starting point", heading: "What would you like to make easier?", body: "Pick the situation that matters today. Start with one topic and practise at a pace that works for your dog." },
    "/guides": { eyebrow: "Practical reading", heading: "Start with the question on your mind.", body: "Browse the available guide summaries for ideas you can explore in everyday situations." },
    "/premium": { eyebrow: "Plan details", heading: "Explore what may be available.", body: "Review the topics below, then check your app and app store for current features, eligibility and subscription terms." },
    "/our-story": { eyebrow: "About the Academy", heading: "The ideas behind the experience.", body: "Learn about the Academy's training approach, its AI coaching feature and the people and product information available in this demo." },
  };
  return <article className="content-page">
    <div className="content-hero"><span className="eyebrow">{entry.group}</span><h1>{entry.title}</h1><p>{entry.summary}</p></div>
    <div className="article-body">
      {path === "/training" && detail && <section className="detail-opening"><ContentBlocks blocks={detail.opening} /></section>}
      {detail?.sections.map((section, index) => <section className="article-section" key={section.heading}><h2>{section.heading}</h2><ContentBlocks blocks={section.blocks ?? []} />{section.faqs?.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>)}
      {index && <section className="category-browse" aria-labelledby="category-browse-title">
        <div className="category-browse-heading"><span className="eyebrow">{browseIntro[path]?.eyebrow ?? "Explore"}</span><h2 id="category-browse-title">{browseIntro[path]?.heading ?? `Explore ${entry.title}`}</h2><p>{browseIntro[path]?.body ?? entry.summary}</p></div>
        {carouselIndex ? <HorizontalTiltCarousel cards={indexPages} label={`${entry.title} categories`} /> : <div className="card-grid">{indexPages.map((item) => <PageCard key={item.path} page={item} />)}</div>}
        {path === "/training" && <p className="content-review-note">Supplied Training Library copy · app availability and lesson destinations require verification against the current release.</p>}
        {path === "/training" && <div className="training-app-cta"><Link className="button" href="/go/app-store">View All Training <AcademyIcon name="arrowRight" className="size-3.5" /></Link><span>App destination pending verification · public training topics remain available here</span></div>}
      </section>}
      <div className="article-cta"><h2>Choose a small next step.</h2><p>Explore a training topic or see how the Academy works.</p><Link className="button" href="/how-it-works">How It Works</Link></div>
    </div>
  </article>;
}

function renderText(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]*\))/g).map((part) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return match ? <a key={part} href={match[2]}>{match[1]}</a> : part;
  });
}

function HowItWorks({ page, detail }: { page: (typeof pages)[number]; detail: ArticleDetail }) {
  const stepSection = detail.sections[0];
  const stepScreens = [
    { eyebrow: "DOG PROFILE", title: "Tell us about your dog", subtitle: "Age, routine & first goal", ctaLabel: "Save profile", badge: "Step 1", mode: "profile" as const },
    { eyebrow: "SUGGESTED LESSON", title: "Loose-lead doorway steps", subtitle: "Tailored to your dog’s pace", ctaLabel: "Open lesson", badge: "Step 2", mode: "personalised" as const },
    { eyebrow: "PRACTISE TOGETHER", title: "Camera-guided session", subtitle: "Live cue & reward timing", ctaLabel: "Start practice", badge: "Step 3", mode: "camera" as const },
    { eyebrow: "ASK LUX AI COACH", title: "Get unstuck mid-week", subtitle: "Ask what happened in practice", ctaLabel: "Ask LUX", badge: "Step 4", mode: "lux" as const },
    { eyebrow: "PROGRESS HISTORY", title: "See what feels easier", subtitle: "Repeat or try the next skill", ctaLabel: "View history", badge: "Step 5", mode: "progress" as const },
  ];
  const steps: WalkthroughStep[] = [];
  let current: WalkthroughStep | undefined;
  for (const block of stepSection?.blocks ?? []) {
    if (block.kind === "ordered") {
      const raw = block.items[0] ?? "";
      const title = raw.replace(/^\*\*\d+\.\s*/, "").replace(/\*\*$/, "");
      const screen = stepScreens[steps.length] ?? {
        eyebrow: "ACADEMY LESSON",
        title,
        subtitle: "A small step for you and your dog",
        ctaLabel: "Continue",
        badge: "Preview",
        mode: "lesson" as const,
      };
      current = { title, body: "", screen };
      steps.push(current);
    } else if (block.kind === "paragraph" && current) current.body += `${current.body ? " " : ""}${block.text}`;
  }
  return <article className="how-page">
    <section className="how-hero"><div className="how-hero-copy"><span className="eyebrow">{page.group}</span><h1>{page.title}</h1><p>{page.summary}</p><ContentBlocks blocks={detail.opening} /></div><div className="how-mascot"><img src="/branding/graduate-mascot.webp" alt="Golden retriever puppy wearing a graduation cap and green bandana" width="1000" height="1039" /></div></section>
    {steps.length > 0 && <section className="section steps-section"><div className="section-heading"><div><span className="eyebrow">Your first training session</span><h2>{stepSection?.heading}</h2></div></div><Walkthrough steps={steps} /></section>}
    <div className="source-sections">{detail.sections.slice(1).map((section,index)=><section className="section source-content-section" key={section.heading}><div className="section-heading"><div><span className="eyebrow">{String(index+1).padStart(2,"0")}</span><h2>{section.heading}</h2></div></div><ContentBlocks blocks={section.blocks ?? []} />{section.faqs?.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{renderSourceText(answer)}</p></details>)}</section>)}</div>
  </article>;
}
