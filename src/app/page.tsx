import Link from "next/link";
import { pages } from "@/content/pages";
import { DownloadActions } from "@/components/download-actions";
import { PageCard } from "@/components/page-card";
import { PhoneShowcase } from "@/components/ui/phone-showcase";
import { TransitionLink } from "@/components/motion/transition-link";
import { Reveal } from "@/components/motion/reveal";

const bentoFeatures = [
  {
    eyebrow: "Tailored to your dog",
    title: "Personalised Training",
    description:
      "Lessons shaped around your dog's age, experience and the everyday skill you want to make easier.",
    href: "/features/personalised-training",
    span: "bento-span-3",
  },
  {
    eyebrow: "At your dog's pace",
    title: "Progress Tracking",
    description:
      "Look back at completed lessons and decide when your dog is ready for the next step.",
    href: "/features/progress-tracking",
    span: "bento-span-3",
  },
  {
    eyebrow: "24/7 guidance",
    title: "LUX AI Coach",
    description:
      "Ask what to try next when a session stalls or your dog gets distracted.",
    href: "/features/lux-ai-coach",
    span: "bento-span-2",
  },
  {
    eyebrow: "Guided practice",
    title: "Train With Camera",
    description:
      "Camera-assisted guidance for supported exercises during your session.",
    href: "/features/train-with-camera",
    span: "bento-span-2",
  },
  {
    eyebrow: "Session review",
    title: "Video Analysis",
    description:
      "Revisit supported training clips and spot small wins you might have missed.",
    href: "/features/video-analysis",
    span: "bento-span-2",
  },
];

export default function Home() {
  const featured = [
    "/training/puppy-training",
    "/training/recall",
    "/training/lead-walking",
  ].map((path) => pages.find((page) => page.path === path)!);

  return (
    <>
      <section className="home-hero">
        <div className="home-hero-copy">
          <span className="eyebrow">Premium AI-powered dog training</span>
          <h1>
            Train smarter.
            <br />
            <em>Bond deeper.</em>
          </h1>
          <p>
            Personalised training and practical guidance for the moments you
            share with your dog. Start with a goal, choose a lesson and grow
            together one small step at a time.
          </p>
          <DownloadActions />
          <Link className="subtle-link" href="/how-it-works">
            See how the Academy works <span>→</span>
          </Link>
        </div>

        
        <div className="v2-home-device"><PhoneShowcase screen={{eyebrow:"TODAY?S LESSON",title:"Practise coming when called",subtitle:"Reward-based recall",ctaLabel:"Start lesson",badge:"Temporary preview"}} stepKey="home" caption="Temporary illustration ? genuine app demo coming later" /></div>
      </section>

      <Reveal>
        <section className="section section-narrow intro-block">
          <span className="eyebrow">Welcome to the Academy</span>
          <h2>Training that fits real life with your dog.</h2>
          <p>
            Whether you are welcoming a puppy, helping a rescue dog settle in or
            revisiting familiar skills, find a kind place to begin. The Academy
            combines a Training Library with app tools designed to support
            practice.
          </p>
          <TransitionLink className="button cinematic-cta" href="/how-it-works">
            See how it works
          </TransitionLink>
        </section>
      </Reveal>

      <Reveal>
        <section className="section bento-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                AI-powered tools, for everyday practice
              </span>
              <h2>A little help at every stage of training.</h2>
            </div>
            <Link className="text-link" href="/features">
              Explore all features →
            </Link>
          </div>
          <div className="bento-grid">
            {bentoFeatures.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`bento-card ${item.span}`}
              >
                <span className="eyebrow">{item.eyebrow}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="text-link">Explore feature →</span>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section tinted">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Start with a goal</span>
              <h2>What would you like to make easier?</h2>
            </div>
            <Link className="text-link" href="/training">
              Browse all training →
            </Link>
          </div>
          <div className="card-grid">
            {featured.map((page) => (
              <PageCard key={page.path} page={page} />
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section quote-block">
          <span className="eyebrow">Our approach</span>
          <h2>Kind training. Small steps. More moments to enjoy together.</h2>
          <p>
            Reward-based practice helps your dog learn which behaviours are
            worth repeating. Keep sessions positive, make each step achievable
            and let your dog&apos;s pace guide you.
          </p>
          <Link className="text-link" href="/our-story/training-philosophy">
            Read our training philosophy →
          </Link>
        </section>
      </Reveal>

      <Reveal>
        <section className="section premium-showcase">
          <div className="premium-showcase-inner">
            <span className="eyebrow">Puppy Pop Premium</span>
            <h2>More ways to practise together.</h2>
            <p>
              Explore additional training content and app tools designed to
              support your routine. Feature availability and plans vary by
              country and app store.
            </p>
            <div className="premium-actions">
              <Link className="button button-gold" href="/premium/whats-included">
                See what&apos;s included
              </Link>
              <Link className="text-link link-light" href="/subscription-information">
                Subscription information →
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      <section className="final-cta">
        <span className="eyebrow">A premium training companion</span>
        <h2>Your next great habit starts with one small step.</h2>
        <p>Find a place to begin with The Puppy Pop Academy.</p>
        <DownloadActions />
      </section>
    </>
  );
}
