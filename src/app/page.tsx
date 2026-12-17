import { pages } from "@/content/pages";
import { DownloadActions } from "@/components/download-actions";
import { PhoneShowcase } from "@/components/ui/phone-showcase";
import { TiltLinkCard } from "@/components/ui/tilt-link-card";
import { AcademyWayCard } from "@/components/ui/academy-way-card";
import { Reveal } from "@/components/motion/reveal";
import { TransitionLink } from "@/components/motion/transition-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { AcademyIcon } from "@/components/icons/fa-icon";

type FeatureCardItem = {
  path: string;
  eyebrow: string;
  preview: "personalised" | "progress" | "lux" | "camera" | "video";
};

const featureCards: FeatureCardItem[] = [
  {
    path: "/features/personalised-training",
    eyebrow: "Start with your dog",
    preview: "personalised",
  },
  {
    path: "/features/progress-tracking",
    eyebrow: "One step at a time",
    preview: "progress",
  },
  {
    path: "/features/lux-ai-coach",
    eyebrow: "A helpful prompt",
    preview: "lux",
  },
  {
    path: "/features/train-with-camera",
    eyebrow: "Practise together",
    preview: "camera",
  },
  {
    path: "/features/video-analysis",
    eyebrow: "Look back together",
    preview: "video",
  },
];

const trainingPaths = [
  "/training/puppy-training",
  "/training/recall",
  "/training/lead-walking",
];

const trainingMedia = [
  { image: "/branding/graduate-mascot.webp", imageClass: "object-contain object-bottom p-3 bg-[#f3ede0]" },
  { image: "/images/home/training-moment.webp", imageClass: "object-cover object-[center_26%]" },
  { image: "/images/home/treat-practice.webp", imageClass: "object-cover object-[center_42%]" },
];

const trainingCards = trainingPaths.flatMap((path, index) => {
  const page = pages.find((item) => item.path === path);
  return page ? [{ ...page, ...trainingMedia[index] }] : [];
});

const deviceSteps = [
  {
    num: "01",
    title: "Pick a daily goal",
    detail: "Switch between Calm walks, Recall, or Settle inside the lesson preview.",
  },
  {
    num: "02",
    title: "Follow 3 short cues",
    detail: "Work through bite-sized steps designed for a five-minute window.",
  },
  {
    num: "03",
    title: "End on a win",
    detail: "Tick off each cue and save your progress at your dog’s pace.",
  },
] as const;

const academyPrinciples = [
  {
    label: "Always",
    tone: "always" as const,
    items: [
      "Clear reward timing",
      "5-minute daily wins",
      "Calm, dog-paced steps",
    ],
  },
  {
    label: "Never",
    tone: "never" as const,
    items: [
      "Harsh corrections",
      "Long repetitive drills",
      "One-size-fits-all pressure",
    ],
  },
] as const;

const approachHighlights = [
  {
    title: "Reward-based",
    detail: "Reinforce calm choices so good habits stick naturally.",
  },
  {
    title: "5-minute sessions",
    detail: "Short daily wins that fit right into ordinary routines.",
  },
  {
    title: "At your dog’s pace",
    detail: "Move forward only when each small step feels comfortable.",
  },
] as const;

const homeFaqs = [
  {
    q: "What age can we start?",
    a: "You can begin from day one with a young puppy—focusing on gentle routines, toilet timing, and name attention—or introduce an adult or rescue dog at any stage using a starting point that fits what they already know.",
  },
  {
    q: "How does Train With Camera work?",
    a: "Prop your phone up nearby so you and your dog are in frame. As you practise a lesson, the app detects your cue, highlights reward timing on screen, and gives calm feedback so you don’t have to guess.",
  },
  {
    q: "Is it free to try?",
    a: "The Academy includes guided lessons and core training library topics to help you get started. Puppy Pop Premium expands access to LUX AI Coach conversations, Train With Camera sessions, and Video Analysis replays.",
  },
  {
    q: "Do I need extra gear?",
    a: "No special equipment is required—just everyday treats or kibble your dog enjoys, a comfortable lead or collar, and five quiet minutes in your kitchen, hallway, or garden.",
  },
] as const;

function FeatureCardPreview({ preview }: { preview: FeatureCardItem["preview"] }) {
  if (preview === "personalised") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#efe9da] p-5 sm:p-6">
        <div className="w-full max-w-[380px] rounded-2xl border border-[#dfd5be] bg-white p-4 shadow-[0_10px_26px_rgba(4,61,48,0.06)]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-[#eff6f1] px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-[#075B45]">
              <AcademyIcon name="paw" className="size-3" />
              Today’s lesson
            </span>
            <span className="text-[0.72rem] font-semibold text-[#7A6332]">Milo · 5 mo</span>
          </div>
          <p className="mt-2.5 mb-1 font-home-serif text-base font-semibold text-[#142B55]">
            Loose-lead doorway steps
          </p>
          <p className="mb-3 text-xs text-[#5f665f]">5 min · Calm greeting routine</p>
          <div className="flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#ebe6d8]">
              <div className="h-full w-2/3 rounded-full bg-[#075B45]" />
            </div>
            <span className="text-[0.68rem] font-bold text-[#075B45] tabular-nums">2/3 cues</span>
          </div>
        </div>
      </div>
    );
  }

  if (preview === "progress") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#e9efe9] p-5 sm:p-6">
        <div className="w-full max-w-[380px] rounded-2xl border border-[#d1ddd4] bg-white p-4 shadow-[0_10px_26px_rgba(4,61,48,0.06)]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.09em] text-[#075B45]">
              <AcademyIcon name="chart" className="size-3" />
              Weekly milestones
            </span>
            <span className="rounded-md bg-[#f5efe1] px-2 py-0.5 text-[0.7rem] font-bold text-[#7A6332] tabular-nums">
              4 sessions
            </span>
          </div>
          <div className="grid gap-2.5">
            <div>
              <div className="mb-1 flex justify-between text-[0.72rem] font-semibold text-[#142B55]">
                <span>Indoor recall</span>
                <span className="tabular-nums text-[#075B45]">86%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[#ece6d7]">
                <div className="h-full w-[86%] rounded-full bg-[#075B45]" />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[0.72rem] font-semibold text-[#142B55]">
                <span>Doorway pause</span>
                <span className="tabular-nums text-[#075B45]">64%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[#ece6d7]">
                <div className="h-full w-[64%] rounded-full bg-[#B99A59]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (preview === "lux") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#efeadd] p-4 sm:p-5">
        <div className="flex w-full flex-col gap-2">
          <div className="self-end rounded-xl rounded-br-sm border border-[#e2dccb] bg-white px-3 py-2 text-[0.72rem] leading-snug text-[#252A28] shadow-xs">
            “Puppy pops up before I reach for a treat?”
          </div>
          <div className="self-start rounded-xl rounded-bl-sm border border-[#075B45]/20 bg-[#e6f1ea] px-3 py-2 shadow-xs">
            <span className="inline-flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.09em] text-[#075B45]">
              <AcademyIcon name="sparkles" className="size-2.5" />
              LUX AI Coach
            </span>
            <span className="mt-0.5 block text-[0.72rem] leading-snug text-[#142B55]">
              Say “yes” first, then reach low to reward.
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (preview === "camera") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#043D30] p-4 sm:p-5">
        <div className="relative flex h-full w-full flex-col justify-between rounded-xl border border-[#B99A59]/40 bg-gradient-to-br from-[#075B45]/60 to-[#043D30] p-3.5 text-white">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded bg-white/15 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.08em]">
              <AcademyIcon name="camera" className="size-2.5 text-[#E5C98B]" />
              Live cue: Sit
            </span>
            <span className="rounded bg-[#E5C98B] px-2 py-0.5 text-[0.65rem] font-bold text-[#142B55] tabular-nums">
              0.7s timing
            </span>
          </div>
          <div className="rounded-lg border border-white/15 bg-black/20 px-3 py-2">
            <span className="block text-[0.62rem] uppercase tracking-[0.08em] text-[#E5C98B]">
              Real-time coaching
            </span>
            <span className="text-xs font-semibold text-white">
              Clear cue · Calm posture held
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#ece7db] p-4 sm:p-5">
      <div className="w-full rounded-2xl border border-[#dcd3be] bg-white p-3.5 shadow-[0_8px_22px_rgba(20,43,85,0.06)]">
        <div className="mb-2.5 flex items-center justify-between text-[0.68rem] font-bold">
          <span className="inline-flex items-center gap-1.5 text-[#142B55]">
            <AcademyIcon name="video" className="size-3 text-[#075B45]" />
            Clip · Lead greeting
          </span>
          <span className="text-[#075B45] tabular-nums">0:04 / 0:12</span>
        </div>
        <div className="relative mb-3 h-2 rounded-full bg-[#e9e3d4]">
          <div className="h-full w-1/2 rounded-full bg-[#075B45]" />
          <span className="absolute left-[34%] top-1/2 size-3 -translate-y-1/2 rounded-full border-2 border-white bg-[#142B55]" />
          <span className="absolute left-[52%] top-1/2 size-3 -translate-y-1/2 rounded-full border-2 border-white bg-[#B99A59]" />
        </div>
        <div className="flex items-center justify-between gap-2 text-[0.68rem] text-[#5f665f]">
          <span>Cue marked · 0:04</span>
          <span className="font-semibold text-[#075B45]">Reward 1s earlier</span>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ item, index }: { item: FeatureCardItem; index: number }) {
  const page = pages.find((candidate) => candidate.path === item.path);
  if (!page) return null;
  const isTopRow = index < 2;
  const colSpanClass = isTopRow
    ? "md:col-span-6"
    : index < 4
      ? "md:col-span-6 lg:col-span-4"
      : "md:col-span-12 lg:col-span-4";
  return (
    <TiltLinkCard
      href={page.path}
      index={index}
      className={colSpanClass}
    >
      <Card className={`home-feature-card home-feature-card--${index + 1} relative h-full bg-white`}>
        <div
          className={`home-feature-image relative w-full overflow-hidden border-b border-[#ece6d8] ${
            isTopRow ? "h-[210px] sm:h-[225px]" : "h-[185px] sm:h-[195px]"
          }`}
        >
          <FeatureCardPreview preview={item.preview} />
        </div>
        <CardContent className="flex flex-1 flex-col px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="text-[0.7rem] font-bold uppercase tracking-[0.13em] text-[#7a6332]">
              {item.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-[#e5decb] bg-[#faf7ef] text-xs font-semibold text-[#075b45] transition-colors group-hover:border-[#b99a59] group-hover:bg-[#eff6f1]"
            >
              <AcademyIcon
                name="arrowUpRight"
                className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
          <CardHeader className="gap-2">
            <CardTitle className="home-card-title-link font-home-serif text-xl font-semibold leading-snug tracking-[-0.02em] text-[#142b55] sm:text-[1.45rem]">
              {page.title}
            </CardTitle>
            <CardDescription className="line-clamp-3 text-[0.94rem] leading-7 text-[#5f665f]">
              {page.summary}
            </CardDescription>
          </CardHeader>
        </CardContent>
      </Card>
    </TiltLinkCard>
  );
}

export default function Home() {
  return (
    <div className="home-redesign">
      <section className="home-editorial-hero mx-auto grid w-full max-w-[1440px] items-center gap-7 px-5 pb-12 pt-6 sm:gap-10 sm:px-8 sm:pb-20 sm:pt-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14 lg:px-12 lg:pb-20 lg:pt-14 xl:px-[72px]">
        <div className="home-hero-copy relative z-10 max-w-[600px]">
          <span className="eyebrow mb-2.5 sm:mb-4">A kinder way to learn together</span>
          <h1 className="mb-3.5 max-w-[11ch] font-home-serif text-[clamp(3.15rem,6.6vw,6rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-[#142b55] sm:mb-5">
            Train smarter.<br /><em className="font-medium text-[#075b45]">Bond deeper.</em>
          </h1>
          <p className="mb-5 max-w-[50ch] text-base leading-7 text-[#515a55] sm:mb-7 sm:text-[1.08rem] sm:leading-8">
            Personalised training and practical guidance for the moments you share with your dog. Start with a goal, choose a lesson and grow together one small step at a time.
          </p>
          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <TransitionLink className={`${buttonVariants("primary")} home-primary-cta`} href="/training">
              Explore training <AcademyIcon name="arrowRight" className="size-4" />
            </TransitionLink>
            <TransitionLink className="home-inline-link" href="/how-it-works">
              How it works <AcademyIcon name="arrowRight" className="size-3.5" />
            </TransitionLink>
          </div>

          <div className="mt-4 sm:mt-6">
            <DownloadActions align="start" />
          </div>

          <div className="home-trust-strip mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#e4e2d9] pt-4 text-[0.82rem] font-medium text-[#515a55] sm:mt-7 sm:gap-x-5 sm:gap-y-2 sm:pt-5">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#075B45]/75 sm:hidden" />
              Reward-based methodology
            </span>
            <span aria-hidden="true" className="hidden text-[#b99a59] sm:inline">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#075B45]/75 sm:hidden" />
              5-minute daily sessions
            </span>
            <span aria-hidden="true" className="hidden text-[#b99a59] sm:inline">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#075B45]/75 sm:hidden" />
              Puppies &amp; adult dogs
            </span>
          </div>
        </div>

        <figure className="home-hero-photo relative m-0 min-h-[360px] overflow-hidden rounded-[28px] bg-[#d2b48c] shadow-[0_24px_65px_rgba(4,61,48,.14)] sm:min-h-[480px] lg:min-h-[580px]">
          <img
            src="/images/home/hero-walk.webp"
            alt="A person and their dog walking together along a woodland trail."
            width="1600"
            height="1067"
            fetchPriority="high"
            className="h-full w-full object-cover object-[center_45%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#043D30]/80 via-[#043D30]/20 to-transparent" />
          <figcaption className="absolute top-6 left-6 right-6 flex flex-col items-start gap-2.5 sm:top-8 sm:left-8 sm:right-8">
            <span className="inline-flex items-center rounded-full border border-white/25 bg-[#043D30]/55 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#F7F5EF] backdrop-blur-sm">
              Everyday calm · Loose-lead walks
            </span>
            <span className="max-w-[18ch] font-home-serif text-2xl leading-tight text-white drop-shadow sm:text-3xl">
              Small steps.<br />More moments together.
            </span>
          </figcaption>
        </figure>
      </section>

      <Reveal>
        <section className="home-device-band py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-12 xl:px-[72px]">
            <div className="home-device-copy order-2 lg:order-1">
              <span className="eyebrow mb-4">A little structure for each step</span>
              <h2 className="mb-5 max-w-[15ch] font-home-serif text-[clamp(2.4rem,4.5vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#142b55]">
                Training that fits real life with your dog.
              </h2>
              <p className="mb-6 max-w-[54ch] text-base leading-8 text-[#515a55] sm:text-lg">
                Whether you are welcoming a puppy, helping a rescue dog settle in or revisiting familiar skills, find a kind place to begin. The Academy combines a Training Library with app tools designed to support practice.
              </p>

              <ol className="mb-7 grid max-w-[540px] gap-3 border-t border-[#ddd4bf] pt-5">
                {deviceSteps.map((step) => (
                  <li key={step.num} className="grid grid-cols-[34px_1fr] items-baseline gap-3">
                    <span className="font-home-serif text-sm font-semibold text-[#7A6332]">{step.num}</span>
                    <div className="text-sm leading-relaxed text-[#515a55]">
                      <strong className="font-semibold text-[#142B55]">{step.title}</strong> — {step.detail}
                    </div>
                  </li>
                ))}
              </ol>

              <TransitionLink className={`${buttonVariants("primary")} home-primary-cta`} href="/how-it-works">
                See how the Academy works <AcademyIcon name="arrowRight" className="size-4" />
              </TransitionLink>
            </div>
            <div className="home-device-stage order-1 mx-auto w-full max-w-[380px] lg:order-2">
              <PhoneShowcase
                screen={{
                  eyebrow: "TODAY’S LESSON",
                  title: "Loose-lead doorway steps",
                  subtitle: "Reward-based recall & calm pace",
                  ctaLabel: "Start 5-min session",
                  badge: "Preview",
                  mode: "personalised",
                }}
                stepKey="home"
                caption="Interactive app preview · try switching goals or checking steps"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="home-features-section py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[72px]">
            <div className="mb-9 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-[660px]">
                <span className="eyebrow mb-3">A companion for the journey</span>
                <h2 className="mb-0 font-home-serif text-[clamp(2.35rem,4.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#142b55]">
                  Helpful tools, grounded in everyday practice.
                </h2>
              </div>
              <TransitionLink className="home-inline-link mb-1 shrink-0" href="/features">
                Explore all features <AcademyIcon name="arrowRight" className="size-4" />
              </TransitionLink>
            </div>
            <div className="home-feature-grid grid grid-cols-1 gap-5 overflow-visible md:grid-cols-12 md:gap-6">
              {featureCards.map((item, index) => <FeatureCard key={item.path} item={item} index={index} />)}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="home-training-section py-16 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[72px]">
            <div className="mb-9 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow mb-3">Start with a goal</span>
                <h2 className="mb-0 font-home-serif text-[clamp(2.35rem,4.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#142b55]">
                  What would you like to make easier?
                </h2>
              </div>
              <TransitionLink className="home-inline-link mb-1 shrink-0" href="/training">
                Browse all training <AcademyIcon name="arrowRight" className="size-4" />
              </TransitionLink>
            </div>
            <div className="grid gap-6 overflow-visible md:grid-cols-3">
              {trainingCards.map((page, index) => (
                <TiltLinkCard key={page.path} href={page.path} index={index}>
                  <Card className="home-training-card h-full bg-[#fffdfa] shadow-sm">
                    <div className="home-training-image h-[215px] w-full overflow-hidden">
                      <img
                        src={page.image}
                        alt={page.title}
                        width="1000"
                        height="700"
                        loading="lazy"
                        className={`h-full w-full ${page.imageClass}`}
                      />
                    </div>
                    <CardContent className="flex flex-1 flex-col px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <span className="text-[0.7rem] font-bold uppercase tracking-[0.13em] text-[#7a6332]">
                          Training library
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-[#e5decb] bg-[#faf7ef] text-xs font-semibold text-[#075b45] transition-colors group-hover:border-[#b99a59] group-hover:bg-[#eff6f1]"
                        >
                          <AcademyIcon
                            name="arrowUpRight"
                            className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </span>
                      </div>
                      <CardHeader className="gap-2.5">
                        <CardTitle className="home-card-title-link font-home-serif text-[1.45rem] font-semibold leading-snug tracking-[-0.025em] text-[#142b55]">
                          {page.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-3 text-sm leading-7 text-[#5f665f]">
                          {page.summary}
                        </CardDescription>
                      </CardHeader>
                    </CardContent>
                  </Card>
                </TiltLinkCard>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="home-approach mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.95fr_1fr] lg:gap-14 lg:px-12 lg:py-24 xl:px-[72px]">
          <AcademyWayCard principles={academyPrinciples} />

          <div className="home-approach-copy">
            <span className="eyebrow mb-4">Our approach</span>
            <h2 className="mb-4 max-w-[15ch] font-home-serif text-[clamp(2.3rem,4.2vw,3.7rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#142b55]">
              Kind training. Small steps. Shared moments.
            </h2>
            <p className="mb-6 max-w-[52ch] text-base leading-8 text-[#515a55]">
              Reward-based practice helps your dog learn which behaviours are worth repeating. Keep sessions positive, make each step achievable and let your dog’s pace guide you.
            </p>
            <ul className="mb-7 max-w-[50ch] list-none space-y-3 border-l-2 border-[#075B45]/20 pl-4">
              {approachHighlights.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-[9px] size-2 shrink-0 rounded-full bg-[#075B45]" />
                  <p className="text-[0.95rem] leading-6 text-[#515a55]">
                    <strong className="font-semibold text-[#142B55]">{item.title}</strong>
                    {" — "}
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
            <TransitionLink className="home-inline-link" href="/our-story/training-philosophy">
              Read our training philosophy <AcademyIcon name="arrowRight" className="size-4" />
            </TransitionLink>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <div className="bg-[#F7F5EF]">
          <div className="mx-auto w-full max-w-[1440px] px-5 py-6 sm:px-8 sm:py-10 lg:px-12 xl:px-[72px]">
            <section className="home-premium-band relative px-6 py-12 text-center sm:px-12 sm:py-16 lg:flex lg:aspect-[16/9] lg:items-center lg:justify-end lg:p-0 lg:text-left">
              <img
                src="/assets/aistudio/image_59c139df.png"
                alt=""
                aria-hidden="true"
                width="1600"
                height="900"
                loading="lazy"
                className="home-premium-card-art pointer-events-none hidden select-none lg:block"
              />
              <div className="relative z-10 mx-auto max-w-[760px] lg:mx-0 lg:w-[53%] lg:max-w-none lg:py-0 lg:pl-6 lg:pr-[7.5%] xl:w-[52%] xl:pb-[5%] xl:pr-[8%]">
                <span className="eyebrow mb-3 text-[#E5C98B] lg:mb-2 lg:text-[0.7rem] xl:mb-3.5 xl:text-[0.72rem]">Puppy Pop Premium</span>
                <h2 className="mx-auto mb-4 max-w-[16ch] font-home-serif text-[clamp(2.25rem,4.5vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#fffaf0] lg:mx-0 lg:mb-2.5 lg:max-w-[15ch] lg:text-[1.95rem] lg:leading-[1.05] xl:mb-4 xl:text-[clamp(2.5rem,3.4vw,3.55rem)]">
                  More ways to practise together.
                </h2>
                <p className="mx-auto mb-7 max-w-[58ch] text-base leading-8 text-white/90 sm:text-lg lg:mx-0 lg:mb-3.5 lg:max-w-[44ch] lg:text-[0.86rem] lg:leading-[1.5] xl:mb-6 xl:text-[1.02rem] xl:leading-7">
                  Explore additional training content and app tools designed to support your routine. Feature availability and plans vary by country and app store.
                </p>
                <ul className="mx-auto mb-8 grid max-w-[760px] list-none grid-cols-1 gap-3 border-y border-white/15 py-4 pl-0 text-sm font-semibold text-[#F7F5EF] sm:grid-cols-3 sm:gap-6 lg:mx-0 lg:mb-4 lg:flex lg:flex-wrap lg:gap-x-4 lg:gap-y-1.5 lg:py-2 lg:text-[0.76rem] xl:mb-7 xl:py-3.5 xl:text-sm">
                  {[
                    "Unlimited LUX AI Coach",
                    "Real-time Train With Camera",
                    "Video Analysis replays",
                  ].map((perk) => (
                    <li key={perk} className="flex items-center justify-center gap-2 lg:justify-start">
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#E5C98B]" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center justify-center gap-3 lg:flex-nowrap lg:justify-start lg:gap-3">
                  <TransitionLink className={`${buttonVariants("gold")} home-warm-cta whitespace-nowrap lg:px-5 lg:py-2.5 lg:text-[0.82rem] xl:px-6 xl:py-3 xl:text-sm`} href="/premium/whats-included">
                    See what’s included
                  </TransitionLink>
                  <TransitionLink className="home-premium-link whitespace-nowrap lg:px-3 lg:py-2 lg:text-[0.82rem] xl:text-sm" href="/subscription-information">
                    Subscription information <AcademyIcon name="arrowRight" className="size-3.5 xl:size-4" />
                  </TransitionLink>
                </div>
              </div>
            </section>
          </div>
        </div>
      </Reveal>

      <section className="home-faq py-14 sm:py-16 lg:py-20" aria-labelledby="home-faq-heading">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[72px]">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <span className="eyebrow mb-3">Common questions</span>
              <h2 id="home-faq-heading" className="mb-3 max-w-[14ch] font-home-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#142B55]">
                Helpful answers before you begin.
              </h2>
              <p className="mb-5 max-w-[40ch] text-sm leading-7 text-[#5f665f]">
                Everything you need to know about starting short, reward-based sessions with the app.
              </p>
              <TransitionLink className="home-inline-link" href="/faqs">
                Browse all FAQs <AcademyIcon name="arrowRight" className="size-3.5" />
              </TransitionLink>
            </div>
            <div className="border-t border-[#e4e2d9]">
              {homeFaqs.map((item) => (
                <details key={item.q} className="border-b border-[#e4e2d9] py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-home-serif text-lg font-semibold text-[#142B55]">
                    <span>{item.q}</span>
                    <AcademyIcon
                      name="chevronDown"
                      className="faq-chevron size-3.5 shrink-0 text-[#8b7345] transition-transform duration-200"
                    />
                  </summary>
                  <p className="mt-3 mb-0 max-w-[64ch] text-sm leading-7 text-[#515a55]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-final-cta px-5 py-16 text-center sm:px-8 sm:py-20 lg:py-24">
        <span className="eyebrow mb-4">A calm training companion</span>
        <h2 className="mx-auto mb-4 max-w-[17ch] font-home-serif text-[clamp(2.4rem,4.6vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#142b55]">
          Your next great habit starts with one small step.
        </h2>
        <p className="mx-auto mb-8 max-w-[48ch] text-base leading-8 text-[#5f665f] sm:text-lg">
          Find a place to begin with The Puppy Pop Academy.
        </p>
        <DownloadActions align="center" />
      </section>
    </div>
  );
}
