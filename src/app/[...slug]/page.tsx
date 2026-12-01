import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DownloadActions } from "@/components/download-actions";
import { HorizontalTiltCarousel } from "@/components/horizontal-tilt-carousel";
import { PageCard } from "@/components/page-card";
import { PhoneShowcase } from "@/components/ui/phone-showcase";
import { Walkthrough, type WalkthroughStep } from "@/components/how-it-works/walkthrough";
import { goals, indexes, pages } from "@/content/pages";
import { longform } from "@/content/longform";

const howSteps: WalkthroughStep[] = [
  {
    title: "Tell us about your dog",
    body: "Start with your dog's age, what they already know and the skill you'd like to work on. Your answers help shape training recommendations.",
    screen: {
      eyebrow: "STEP 01 · PROFILE",
      title: "Meet your dog's plan",
      subtitle: "Age, experience & top goal",
      ctaLabel: "Continue",
      badge: "Step 1 of 5",
    },
  },
  {
    title: "Choose a lesson that fits your goal",
    body: "Open a suggested lesson or browse the Training Library. Choose what feels useful for your dog today.",
    screen: {
      eyebrow: "YOUR NEXT LESSON",
      title: "Practise coming when called",
      subtitle: "5 min · Reward-based recall",
      ctaLabel: "Start lesson",
      badge: "Recommended",
    },
  },
  {
    title: "Try the exercise together",
    body: "Choose a quiet moment, keep the session short and reward the behaviour you want your dog to repeat.",
    screen: {
      eyebrow: "STEP 03 · PRACTICE",
      title: "Short, kind sessions",
      subtitle: "Reward small wins at their pace",
      ctaLabel: "Mark complete",
      badge: "Step 3 of 5",
    },
  },
  {
    title: "Ask for help when you get stuck",
    body: "Tell LUX AI Coach what you tried, where you practised and what your dog did. Feature availability may vary.",
    screen: {
      eyebrow: "STEP 04 · LUX AI COACH",
      title: "Ask LUX for ideas",
      subtitle: "Tailored tips for your session",
      ctaLabel: "Ask LUX",
      badge: "Step 4 of 5",
    },
  },
  {
    title: "Decide what to practise next",
    body: "Look back at completed lessons. Repeat a familiar exercise or choose another skill when your dog is ready.",
    screen: {
      eyebrow: "STEP 05 · PROGRESS",
      title: "See how far you've come",
      subtitle: "Review completed habits",
      ctaLabel: "Next skill",
      badge: "Step 5 of 5",
    },
  },
];

export function generateStaticParams() {
  const paths = [...pages, ...indexes, { path: "/go/app-store" }, { path: "/go/google-play" }].map((item) => item.path);
  return [...new Set(paths)].map((path) => ({ slug: path.slice(1).split("/") }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const path = `/${slug.join("/")}`;
  const entry = [...pages, ...indexes].find((item) => item.path === path);
  if (path.startsWith("/go/")) return { title: "Download links pending verification", robots: { index: false, follow: false } };
  if (path === "/how-it-works") return { title: "How The Puppy Pop Academy Works | Personalised AI Dog Training", description: "See how The Puppy Pop Academy tailors dog training to your goals. Choose reward-based lessons, ask LUX AI Coach for help and track your dog's progress.", alternates: { canonical: path } };
  return entry ? { title: entry.title, description: entry.summary, alternates: { canonical: path } } : {};
}

export default async function ContentRoute({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const path = `/${slug.join("/")}`;
  const page = pages.find((item) => item.path === path);
  const index = indexes.find((item) => item.path === path);
  if (path.startsWith("/go/")) return <section className="section section-narrow placeholder-page"><span className="eyebrow">Demo placeholder</span><h1>Store listing not verified yet</h1><p>This button is shown for design review only. It will be connected after the official Academy listing is confirmed.</p><Link className="button" href="/how-it-works">Back to How It Works</Link></section>;
  if (!page && !index) notFound();
  if (path === "/how-it-works") return <HowItWorks />;

  const entry = index ?? page!;
  const detail = longform[path];
  const indexPages = index ? pages.filter((item) => item.group === index.group && item.path !== index.path) : [];
  const carouselIndex = ["/features", "/training", "/premium"].includes(path);
  return <article className="content-page">
    <div className="content-hero"><span className="eyebrow">{entry.group}</span><h1>{entry.title}</h1><p>{entry.summary}</p></div>
    {path.startsWith("/features/") && <div className="feature-demo"><div><span className="eyebrow">App showcase</span><h2>{entry.title} in the Academy</h2><p>A genuine demonstration will be added when available.</p></div><PhoneShowcase screen={{eyebrow: "FEATURE PREVIEW", title: entry.title, subtitle: "A glimpse of your Academy experience", ctaLabel: "Explore", badge: "Temporary preview"}} stepKey={path} caption="Temporary illustration ? genuine app demo coming later" /></div>}
    <div className="article-body">
      {page && !index && page.paragraphs.map((paragraph) => <p key={paragraph}>{renderText(paragraph)}</p>)}
      {page && !index && page.highlights && <div className="highlight-box"><h2>A few places to start</h2><ul>{page.highlights.map((item) => <li key={item}>{item}</li>)}</ul></div>}
      {detail?.sections.map((section) => <section className="article-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{renderText(paragraph)}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>)}
      {index && (carouselIndex ? <HorizontalTiltCarousel cards={indexPages} label={`${entry.title} categories`} /> : <div className="card-grid">{indexPages.map((item) => <PageCard key={item.path} page={item} />)}</div>)}
      {detail?.faqs && <section className="article-faq"><h2>Frequently asked questions</h2>{detail.faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</section>}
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

function HowItWorks() {
  return <article className="how-page">
    <section className="how-hero">
      <div className="how-hero-copy">
        <span className="eyebrow">Kind, reward-based training</span>
        <h1>How The Puppy Pop Academy works</h1>
        <p>Tell us about your dog and one thing you'd love to make easier. Explore lessons, ask for help and choose what to practise next at your own pace.</p>
        <DownloadActions />
        <Link className="subtle-link" href="/features">Explore Academy features →</Link>
      </div>
      <div className="how-mascot"><img src="/branding/graduate-mascot.webp" alt="Golden retriever puppy wearing a graduation cap and green bandana" width="1000" height="1039" /></div>
    </section>
    <section className="section steps-section"><div className="section-heading"><div><span className="eyebrow">From your dog's profile to your first session</span><h2>A simple path to your next lesson.</h2></div></div><Walkthrough steps={howSteps} /><div className="how-step-demo"><div><span className="eyebrow">Step 02 ? Find a lesson</span><h3>A lesson for your goal</h3><p>Explore a suggested lesson or browse the Training Library.</p></div><PhoneShowcase screen={howSteps[1].screen} stepKey="step-2" caption="Temporary illustration ? genuine recommended lesson screenshot pending" /></div></section>
    <section className="section tinted"><div className="section-heading"><div><span className="eyebrow">Start with a moment in your day</span><h2>What would you like to work on first?</h2><p>Pick a goal and explore a starting point.</p></div></div><div className="goals-table"><div className="goals-head"><b>If you'd like to…</b><b>Start here</b></div>{goals.map(([goal, label, href]) => <div className="goal-row" key={href}><span>{goal}</span><Link href={href}>{label} <span aria-hidden="true">→</span></Link></div>)}</div></section>
    <section className="section"><div className="section-heading"><div><span className="eyebrow">Tools for different moments</span><h2>Choose the right tool for your session.</h2></div></div><div className="tool-grid">{[["For a question", "LUX AI Coach", "Bring a specific question about what you tried and what your dog did.", "/features/lux-ai-coach"], ["During practice", "Train With Camera", "Use camera-assisted guidance for supported exercises.", "/features/train-with-camera"], ["After practice", "Video Analysis", "Review supported footage and revisit a moment from your session.", "/features/video-analysis"]].map(([eyebrow, title, description, href]) => <div className="tool-card" key={title}><div className="tool-illustration" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{title === "LUX AI Coach" ? <><path d="M12 14h40v28H32L20 51v-9h-8z"/><path d="M22 28h20M32 19v18"/><circle cx="49" cy="14" r="5"/></> : title === "Train With Camera" ? <><rect x="9" y="18" width="39" height="30" rx="5"/><path d="M48 27l9-6v24l-9-6z"/><circle cx="28" cy="33" r="8"/></> : <><rect x="9" y="14" width="46" height="36" rx="5"/><path d="M27 24l13 8-13 8zM15 44h34"/><circle cx="36" cy="44" r="2"/></>}</svg></div><span className="eyebrow">{eyebrow}</span><h3>{title}</h3><p>{description}</p><Link className="text-link" href={href}>Explore feature →</Link></div>)}</div></section>
    <section className="section philosophy-band"><span className="eyebrow">A kind place to start</span><h2>Build everyday habits with reward-based training.</h2><p>Offering a reward your dog enjoys helps them learn which behaviour to repeat. Read more from <a href="https://kb.rspca.org.au/knowledge-base/what-is-reward-based-dog-training/" target="_blank" rel="noreferrer">RSPCA Australia</a> or the <a href="https://avsab.org/resources/position-statements/" target="_blank" rel="noreferrer">American Veterinary Society of Animal Behavior</a>.</p></section>
    <section className="section progress-panel"><span className="eyebrow">Progress at your dog's pace</span><h2>See how far you've come together.</h2><p>Looking back through completed lessons can help you notice what feels easier and decide whether to repeat an exercise or try the next skill. Achievements and recommendations are shown only where available in the app.</p><Link className="text-link" href="/features/progress-tracking">Explore Progress Tracking →</Link></section>
    <section className="section premium-panel"><span className="eyebrow">More ways to practise</span><h2>What's included with Puppy Pop Premium?</h2><p>Explore additional content and tools. Features, prices and introductory offers can vary by country and app store; check the current plan in your app.</p><Link className="button" href="/premium/whats-included">Explore Premium</Link><Link className="text-link" href="/subscription-information">Subscription information →</Link></section>
    <section className="section faq-section"><span className="eyebrow">Good to know</span><h2>Frequently asked questions</h2><details><summary>Can I use the Academy with an adult or rescue dog?</summary><p>Yes. Start with a skill that matters to your dog now, such as recall, lead walking or settling into a new routine.</p></details><details><summary>Do I need to film every training session?</summary><p>No. You can read a lesson and practise together without filming.</p></details><details><summary>What if my dog needs to repeat a lesson?</summary><p>You can return to the same exercise and ask LUX about a useful next step.</p></details><details><summary>When should I seek professional help?</summary><p>For serious aggression, severe anxiety, sudden behaviour changes or signs of illness, speak with your vet.</p></details><details><summary>Where can I get help with the app?</summary><p>Browse the FAQs. Support contact details are still being verified for this demo.</p></details></section>
    <section className="final-cta"><span className="eyebrow">One small step at a time</span><h2>What will you and your dog practise first?</h2><p>Start with one thing that would make tomorrow easier.</p><DownloadActions /></section>
  </article>;
}
