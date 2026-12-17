import Link from "next/link";
import localFont from "next/font/local";
import { pages } from "@/content/pages";
import { DownloadActions } from "@/components/download-actions";
import { PhoneShowcase } from "@/components/ui/phone-showcase";
import { Reveal } from "@/components/motion/reveal";
import { TransitionLink } from "@/components/motion/transition-link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { HomeIcon, type HomeIconName } from "@/components/icons/home-icon";
import { HomeDogDoodle } from "@/components/illustrations/home-dog-doodle";

const fraunces = localFont({
  src: "./fonts/Fraunces-Variable.ttf",
  variable: "--font-home-fraunces",
  display: "swap",
  weight: "100 900",
});

const dmSans = localFont({
  src: "./fonts/DM-Sans-Variable.ttf",
  variable: "--font-home-dm-sans",
  display: "swap",
  weight: "100 1000",
});

const featureCards: Array<{
  path: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
  icon: HomeIconName;
}> = [
  {
    path: "/features/personalised-training",
    eyebrow: "Start with your dog",
    image: "/images/home/treat-practice.webp",
    imageAlt: "A dog leaning toward a treat offered by its person.",
    icon: "paw",
  },
  {
    path: "/features/progress-tracking",
    eyebrow: "One step at a time",
    image: "/images/home/hero-walk.webp",
    imageAlt: "A person and dog walking along a wooded path.",
    icon: "heart",
  },
  {
    path: "/features/lux-ai-coach",
    eyebrow: "A helpful prompt",
    image: "/images/home/training-moment.webp",
    imageAlt: "A dog looking up toward a person's hand during practice.",
    icon: "paw",
  },
  {
    path: "/features/train-with-camera",
    eyebrow: "Practise together",
    image: "/images/home/treat-practice.webp",
    imageAlt: "A close view of a dog taking a reward during a lesson.",
    icon: "bone",
  },
  {
    path: "/features/video-analysis",
    eyebrow: "Look back together",
    image: "/images/home/hero-walk.webp",
    imageAlt: "A person and dog sharing a quiet walk outdoors.",
    icon: "book",
  },
];

const trainingPaths = [
  "/training/puppy-training",
  "/training/recall",
  "/training/lead-walking",
];

const trainingPhotos = [
  "/images/home/treat-practice.webp",
  "/images/home/training-moment.webp",
  "/images/home/hero-walk.webp",
];

const trainingCards = trainingPaths.flatMap((path, index) => {
  const page = pages.find((item) => item.path === path);
  return page ? [{ ...page, image: trainingPhotos[index] }] : [];
});

function FeatureCard({ item, index }: { item: (typeof featureCards)[number]; index: number }) {
  const page = pages.find((candidate) => candidate.path === item.path);
  if (!page) return null;
  return (
    <Card className={`home-feature-card home-feature-card--${index + 1} group relative bg-white`}>
      <div className="home-feature-image relative aspect-[1.45] overflow-hidden">
        <img src={item.image} alt={item.imageAlt} loading="lazy" width="1000" height="690" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#043d30]/50 via-transparent to-transparent" />
        <span className="home-feature-icon absolute bottom-5 left-5 grid size-12 place-items-center rounded-full bg-[#f7f5ef] text-[#075b45] shadow-lg">
          <HomeIcon name={item.icon} className="size-5" />
        </span>
      </div>
      <CardContent className="flex h-full flex-col px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
        <Badge tone="green" className="mb-3">{item.eyebrow}</Badge>
        <CardHeader className="gap-2">
          <CardTitle className="font-home-serif text-2xl font-semibold tracking-[-0.025em] text-[#142b55] sm:text-[1.75rem]">
            <Link className="home-card-title-link" href={page.path}>{page.title}</Link>
          </CardTitle>
          <CardDescription className="max-w-[38ch] text-[0.94rem] leading-7 text-[#5f665f]">
            {page.summary}
          </CardDescription>
        </CardHeader>
        <CardFooter className="mt-5 gap-2 px-0 text-sm font-bold text-[#075b45]">
          Explore feature <HomeIcon name="arrow" className="size-3.5 transition-transform group-hover:translate-x-1" />
        </CardFooter>
      </CardContent>
    </Card>
  );
}

export default function Home() {
  return (
    <div className={`${fraunces.variable} ${dmSans.variable} home-redesign`}>
      <section className="home-editorial-hero mx-auto grid w-full max-w-[1440px] items-center gap-9 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12 lg:px-12 lg:pb-24 lg:pt-16 xl:px-[76px]">
        <div className="home-hero-copy relative z-10 max-w-[590px]">
          <Badge className="mb-6" tone="gold">
            A kinder way to learn together
          </Badge>
          <h1 className="mb-6 max-w-[10ch] font-home-serif text-[clamp(3.5rem,8vw,7.3rem)] font-semibold leading-[0.91] tracking-[-0.06em] text-[#142b55]">
            Train smarter.<br /><em className="font-medium text-[#075b45]">Bond deeper.</em>
          </h1>
          <p className="mb-8 max-w-[49ch] text-base leading-8 text-[#515a55] sm:text-lg sm:leading-8">
            Personalised training and practical guidance for the moments you share with your dog. Start with a goal, choose a lesson and grow together one small step at a time.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <TransitionLink className={`${buttonVariants("primary")} home-primary-cta`} href="/training">
              Explore training <HomeIcon name="arrow" className="size-4" />
            </TransitionLink>
            <TransitionLink className={`${buttonVariants("outline")} home-secondary-cta`} href="/how-it-works">
              How it works
            </TransitionLink>
          </div>
          <div className="home-hero-footnote mt-7 flex items-center gap-3 text-sm text-[#646b62]">
            <HomeIcon name="paw" className="size-4 text-[#b99a59]" />
            Practical lessons for everyday life
          </div>
        </div>

        <figure className="home-hero-photo relative m-0 min-h-[360px] overflow-hidden rounded-[30px] bg-[#d2b48c] shadow-[0_28px_75px_rgba(4,61,48,.16)] sm:min-h-[500px] lg:min-h-[610px]">
          <img
            src="/images/home/hero-walk.webp"
            alt="A person and their dog walking together along a woodland trail."
            width="1600"
            height="1067"
            fetchPriority="high"
          />
          <div className="home-hero-photo-shade absolute inset-0" />
          <figcaption className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
            <span className="max-w-[18ch] font-home-serif text-2xl leading-tight text-white drop-shadow sm:text-3xl">Small steps.<br />More moments together.</span>
            <span className="home-photo-credit rounded-full bg-white/90 px-3 py-2 text-[0.68rem] font-semibold text-[#043d30]">Photo: Annie Spratt</span>
          </figcaption>
          <span className="home-hero-stamp absolute right-5 top-5 grid size-[78px] rotate-6 place-items-center rounded-full border border-[#f7f5ef]/70 bg-[#f7f5ef]/95 text-center font-home-serif text-[0.77rem] leading-[1.05] text-[#075b45] shadow-lg sm:right-8 sm:top-8 sm:size-[94px] sm:text-sm">
            made for<br />real life
          </span>
        </figure>
      </section>

      <Reveal>
        <section className="home-device-band grid items-center gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.8fr] lg:gap-16 lg:px-12 lg:py-24 xl:px-[11%]">
          <div className="home-device-copy order-2 lg:order-1">
            <Badge tone="green" className="mb-5"><HomeIcon name="book" className="mr-2 size-3.5" /> A little structure for each step</Badge>
            <h2 className="mb-5 max-w-[14ch] font-home-serif text-[clamp(2.6rem,5vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#142b55]">
              Training that fits real life with your dog.
            </h2>
            <p className="mb-7 max-w-[55ch] text-base leading-8 text-[#515a55] sm:text-lg">
              Whether you are welcoming a puppy, helping a rescue dog settle in or revisiting familiar skills, find a kind place to begin. The Academy combines a Training Library with app tools designed to support practice.
            </p>
            <TransitionLink className={`${buttonVariants("primary")} home-primary-cta`} href="/how-it-works">
              See how the Academy works <HomeIcon name="arrow" className="size-4" />
            </TransitionLink>
          </div>
          <div className="home-device-stage order-1 mx-auto w-full max-w-[440px] lg:order-2">
            <PhoneShowcase
              screen={{ eyebrow: "TODAY’S LESSON", title: "Practise coming when called", subtitle: "Reward-based recall", ctaLabel: "Start lesson", badge: "Temporary preview" }}
              stepKey="home"
              caption="Illustrative preview · genuine app screens coming later"
            />
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="home-features-section px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[8%]">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-9 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-[660px]">
                <Badge tone="gold" className="mb-4">A companion for the journey</Badge>
                <h2 className="mb-0 font-home-serif text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#142b55]">
                  Helpful tools, grounded in everyday practice.
                </h2>
              </div>
              <TransitionLink className="home-inline-link mb-1 shrink-0" href="/features">
                Explore all features <HomeIcon name="arrow" className="size-4" />
              </TransitionLink>
            </div>
            <div className="home-feature-grid grid gap-4 md:grid-cols-6 md:gap-5">
              {featureCards.map((item, index) => <FeatureCard key={item.path} item={item} index={index} />)}
            </div>
            <p className="mt-5 max-w-[70ch] text-xs leading-6 text-[#686e66]">
              Feature previews are illustrative. Availability and app details are under review.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="home-training-section px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-[8%]">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-9 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Badge tone="green" className="mb-4">Start with a goal</Badge>
                <h2 className="mb-0 font-home-serif text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#142b55]">
                  What would you like to make easier?
                </h2>
              </div>
              <TransitionLink className="home-inline-link mb-1 shrink-0" href="/training">
                Browse all training <HomeIcon name="arrow" className="size-4" />
              </TransitionLink>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {trainingCards.map((page) => (
                <Card key={page.path} className="home-training-card group bg-[#f7f5ef] shadow-sm">
                  <div className="home-training-image aspect-[1.35] overflow-hidden">
                    <img src={page.image} alt="" width="1000" height="700" loading="lazy" />
                  </div>
                  <CardContent className="flex flex-1 flex-col px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
                    <Badge tone="gold" className="mb-3">Training library</Badge>
                    <CardHeader className="gap-3">
                      <CardTitle className="font-home-serif text-[1.65rem] font-semibold leading-tight tracking-[-0.03em] text-[#142b55]">
                        <Link className="home-card-title-link" href={page.path}>{page.title}</Link>
                      </CardTitle>
                      <CardDescription className="line-clamp-4 text-sm leading-7 text-[#5f665f]">{page.summary}</CardDescription>
                    </CardHeader>
                    <CardFooter className="mt-6 gap-2 px-0 text-sm font-bold text-[#075b45]">
                      Read the lesson <HomeIcon name="arrow" className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </CardFooter>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="home-approach grid items-center gap-7 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1fr] lg:gap-14 lg:px-[10%] lg:py-24">
          <div className="home-doodle-panel relative mx-auto grid min-h-[280px] w-full max-w-[520px] place-items-center overflow-hidden rounded-[30px] bg-[#e8dfce] sm:min-h-[350px]">
            <span className="home-doodle-disc absolute left-[11%] top-[14%] size-24 rounded-full bg-[#b99a59]/35 sm:size-32" />
            <HomeDogDoodle />
          </div>
          <div className="home-approach-copy">
            <Badge tone="gold" className="mb-5"><HomeIcon name="heart" className="mr-2 size-3.5" /> Our approach</Badge>
            <h2 className="mb-5 max-w-[13ch] font-home-serif text-[clamp(2.6rem,5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#142b55]">
              Kind training. Small steps. More moments to enjoy together.
            </h2>
            <p className="mb-6 max-w-[55ch] text-base leading-8 text-[#515a55]">
              Reward-based practice helps your dog learn which behaviours are worth repeating. Keep sessions positive, make each step achievable and let your dog’s pace guide you.
            </p>
            <TransitionLink className="home-inline-link" href="/our-story/training-philosophy">
              Read our training philosophy <HomeIcon name="arrow" className="size-4" />
            </TransitionLink>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="home-premium-band mx-5 my-8 overflow-hidden rounded-[32px] px-6 py-12 text-center sm:mx-8 sm:px-12 sm:py-16 lg:mx-[8%] lg:my-12 lg:px-20 lg:py-20">
          <Badge tone="paper" className="mb-5">Puppy Pop Premium</Badge>
          <h2 className="mx-auto mb-4 max-w-[16ch] font-home-serif text-[clamp(2.6rem,5vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#fffaf0]">
            More ways to practise together.
          </h2>
          <p className="mx-auto mb-7 max-w-[62ch] text-base leading-8 text-white/85 sm:text-lg">
            Explore additional training content and app tools designed to support your routine. Feature availability and plans vary by country and app store.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <TransitionLink className={`${buttonVariants("gold")} home-warm-cta`} href="/premium/whats-included">See what’s included</TransitionLink>
            <TransitionLink className="home-premium-link" href="/subscription-information">Subscription information <HomeIcon name="arrow" className="size-4" /></TransitionLink>
          </div>
        </section>
      </Reveal>

      <section className="home-final-cta px-5 py-16 text-center sm:px-8 sm:py-20 lg:py-24">
        <Badge tone="gold" className="mb-5">A premium training companion</Badge>
        <h2 className="mx-auto mb-4 max-w-[17ch] font-home-serif text-[clamp(2.7rem,5vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#142b55]">
          Your next great habit starts with one small step.
        </h2>
        <p className="mx-auto mb-7 max-w-[48ch] text-base leading-8 text-[#5f665f] sm:text-lg">Find a place to begin with The Puppy Pop Academy.</p>
        <DownloadActions />
      </section>
    </div>
  );
}
