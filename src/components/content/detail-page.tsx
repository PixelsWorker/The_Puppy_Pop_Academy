import Link from "next/link";
import { PhoneShowcase, type PhonePreviewMode } from "@/components/ui/phone-showcase";
import type { ArticleDetail, ContentBlock } from "@/content/longform";
import { DownloadActions } from "@/components/download-actions";
import type { AcademyPage } from "@/content/pages";
import { AcademyIcon, type AcademyIconName } from "@/components/icons/fa-icon";

export function DetailPage({ page, detail }: { page: AcademyPage; detail: ArticleDetail }) {
  if (page.path === "/faqs") return <FaqPage page={page} detail={detail} />;
  if (page.path === "/support") return <SupportPage page={page} detail={detail} />;
  if (page.path.startsWith("/features/")) return <FeaturePage page={page} detail={detail} />;
  if (page.path.startsWith("/training/")) return <TrainingPage page={page} detail={detail} />;
  if (page.group === "Premium") return <PremiumPage page={page} detail={detail} />;
  if (page.group === "Guides") return <GuidePage page={page} detail={detail} />;
  return <StoryPage page={page} detail={detail} />;
}

function Crumb({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="detail-crumb" href={href}><AcademyIcon name="arrowLeft" className="size-3.5" /> {children}</Link>;
}

const featureDayHighlights: Record<string, Array<{ moment: string; title: string; copy: string }>> = {
  "/features/personalised-training": [
    { moment: "Morning doorway", title: "Start where pulling begins", copy: "Practise two calm steps inside the front door before stepping onto the street." },
    { moment: "Midday garden", title: "Match your dog’s focus", copy: "Build confidence indoors first, then carry the same cue out to the garden." },
    { moment: "Evening review", title: "Grow at your own pace", copy: "Repeat familiar lessons anytime or move on when your dog feels steady." },
  ],
  "/features/lux-ai-coach": [
    { moment: "Early puppy hours", title: "Help when routines slip", copy: "Ask what to adjust when your puppy pops up before the reward arrives." },
    { moment: "Mid-walk pauses", title: "Clear next-step ideas", copy: "Describe what distracted your dog and get a smaller, kinder step to try next." },
    { moment: "Anytime reflection", title: "Plain-English answers", copy: "No jargon—just calm, reward-based guidance shaped around what happened." },
  ],
  "/features/train-with-camera": [
    { moment: "Hands-free setup", title: "Prop your phone nearby", copy: "Keep both hands free for your lead and treats while the camera follows along." },
    { moment: "During practice", title: "Spot cue timing live", copy: "See immediate feedback on when your cue landed and when the treat arrived." },
    { moment: "Short sessions", title: "End on a clear win", copy: "Notice high-focus moments early so you can finish while your dog is eager." },
  ],
  "/features/video-analysis": [
    { moment: "After a session", title: "Replay quick signals", copy: "Catch subtle ear, tail, and head turns that move too fast during live practice." },
    { moment: "Reward timing", title: "See what earned the treat", copy: "Spot whether a delayed treat rewarded sitting calmly or jumping back up." },
    { moment: "Next attempt", title: "One practical tweak", copy: "Carry a single clear adjustment into tomorrow’s five-minute session." },
  ],
  "/features/progress-tracking": [
    { moment: "Weekly view", title: "Notice quiet wins", copy: "See how clipping on the lead or waiting at the gate got calmer over time." },
    { moment: "Smart repeats", title: "Revisit anytime", copy: "Return to foundation exercises before taking skills into busier parks." },
    { moment: "Steady rhythm", title: "Build a lasting habit", copy: "Keep sessions short, regular, and rewarding for both you and your dog." },
  ],
};

const featureVisualPanels: Array<{ image: string; alt: string; caption: string; isMascot?: boolean }> = [
  {
    image: "/images/home/hero-walk.webp",
    alt: "A person and dog walking calmly along a quiet path together.",
    caption: "Short, repeatable steps build real-world confidence.",
  },
  {
    image: "/images/home/training-moment.webp",
    alt: "A dog looking attentively toward a handler's hand during practice.",
    caption: "Well-timed rewards make the right choice obvious.",
  },
  {
    image: "/images/home/treat-practice.webp",
    alt: "Close-up of a dog eagerly taking a training treat.",
    caption: "Positive reinforcement keeps practice upbeat and clear.",
  },
];

function FeaturePage({ page, detail }: { page: AcademyPage; detail: ArticleDetail }) {
  const screenContent: Record<string, { eyebrow: string; title: string; subtitle: string; action: string; mode: PhonePreviewMode }> = {
    "/features/personalised-training": { eyebrow: "YOUR NEXT STEP", title: "Loose-lead doorway steps", subtitle: "Choose a goal that fits your routine", action: "Start 5-min session", mode: "personalised" },
    "/features/lux-ai-coach": { eyebrow: "ASK LUX", title: "What happened in practice?", subtitle: "Add a moment and ask what to try next", action: "Ask a question", mode: "lux" },
    "/features/train-with-camera": { eyebrow: "SUPPORTED EXERCISE", title: "Set up your practice", subtitle: "Keep your dog and the exercise in view", action: "Start practice", mode: "camera" },
    "/features/video-analysis": { eyebrow: "REVIEW A MOMENT", title: "Look back together", subtitle: "Revisit supported training footage", action: "Review video", mode: "video" },
    "/features/progress-tracking": { eyebrow: "YOUR PROGRESS", title: "Small steps count", subtitle: "Return to a lesson and choose what is next", action: "See lessons", mode: "progress" },
  };
  const screen = screenContent[page.path] ?? screenContent["/features/personalised-training"];
  const dayCards = featureDayHighlights[page.path] ?? featureDayHighlights["/features/personalised-training"];

  return (
    <article className="detail-page detail-page--feature">
      <header className="detail-hero feature-detail-hero">
        <div className="detail-hero-copy">
          <Crumb href="/features">All features</Crumb>
          <span className="eyebrow">Academy feature</span>
          <h1>{page.title}</h1>
          <p className="detail-deck">{safeSourceText(page.summary)}</p>
          {page.highlights && (
            <ul className="feature-points">
              {page.highlights.map((item) => (
                <li key={item}>
                  <span aria-hidden="true"><AcademyIcon name="check" className="size-3" /></span>
                  {item}
                </li>
              ))}
            </ul>
          )}
          <p className="content-review-note">
            Supplied feature copy · availability and behavior require verification against the current app release.
          </p>
          <div className="feature-hero-actions">
            <Link className="button" href="/how-it-works">See how it fits</Link>
            <Link className="text-link" href="/training">Browse training topics <AcademyIcon name="arrowRight" className="size-3.5" /></Link>
          </div>
        </div>
        <div className="feature-device-stage">
          <span className="stage-orbit stage-orbit--one" aria-hidden="true" />
          <span className="stage-orbit stage-orbit--two" aria-hidden="true" />
          <PhoneShowcase
            screen={{ eyebrow: screen.eyebrow, title: screen.title, subtitle: screen.subtitle, ctaLabel: screen.action, badge: "Preview", mode: screen.mode }}
            stepKey={page.path}
            caption="Interactive app preview · release captures pending"
          />
        </div>
      </header>

      <section className="feature-trust-strip" aria-label="Academy training standards">
        <div className="feature-trust-inner">
          <div>
            <span>01 · Reward-based methodology</span>
            <p>Positive reinforcement only—clear cues, timely treats, and zero harsh tools.</p>
          </div>
          <div>
            <span>02 · Short daily sessions</span>
            <p>Designed for five-minute moments before walks, meals, or evening rest.</p>
          </div>
          <div>
            <span>03 · Calm progression</span>
            <p>Repeat familiar skills or step up gently at a pace your dog enjoys.</p>
          </div>
        </div>
      </section>

      <div className="detail-content detail-content--feature">
        <OpeningCopy page={page} detail={detail} />

        <section className="feature-day-strip" aria-labelledby="how-it-helps-heading">
          <div className="feature-day-header">
            <span className="eyebrow">How it helps your day</span>
            <h2 id="how-it-helps-heading">Designed around ordinary moments with your dog.</h2>
          </div>
          <div className="feature-day-grid">
            {dayCards.map((card) => (
              <div className="feature-day-card" key={card.title}>
                <span className="feature-day-moment">{card.moment}</span>
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="detail-sections feature-alternating-sections">
          {detail.sections.map((section, index) => {
            const visual = index < 2 ? featureVisualPanels[index] : null;
            return (
              <section
                className={`article-section${visual ? ` feature-split-section${index % 2 === 1 ? " feature-split-section--reverse" : ""}` : ""}`}
                key={section.heading}
              >
                <div className="feature-split-copy">
                  <div className="article-section-heading">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h2>{section.heading}</h2>
                  </div>
                  <ContentBlocks blocks={section.blocks ?? []} />
                  {section.faqs?.length ? (
                    <div className="detail-faq-items">
                      {section.faqs.map(({ question, answer }) => (
                        <details key={question}>
                          <summary>
                            <span>{safeSourceText(question)}</span>
                            <AcademyIcon name="chevronDown" className="faq-chevron size-3.5 shrink-0 text-[#8b7345] transition-transform duration-200" />
                          </summary>
                          <p>{renderSourceText(safeSourceText(answer))}</p>
                        </details>
                      ))}
                    </div>
                  ) : null}
                </div>
                {visual && (
                  <figure className="feature-split-media">
                    <img src={visual.image} alt={visual.alt} loading="lazy" width="1000" height="700" />
                    <figcaption>{visual.caption}</figcaption>
                  </figure>
                )}
              </section>
            );
          })}
        </div>

        <NextStepPanel
          eyebrow="Keep exploring"
          title="Choose the next useful step."
          body="Browse another Academy feature or look at the training topics behind it."
          primary={{ label: "Explore training", href: "/training" }}
          secondary={{ label: "How It Works", href: "/how-it-works" }}
        />
      </div>
    </article>
  );
}

function TrainingPage({ page, detail }: { page: AcademyPage; detail: ArticleDetail }) {
  const related = trainingRelated[page.path] ?? { label: "Browse training topics", href: "/training" };
  return <article className="detail-page detail-page--training">
    <header className="training-detail-hero">
      <div className="training-hero-copy"><Crumb href="/training">Training Library</Crumb><span className="eyebrow">Training topic · one step at a time</span><h1>{page.title}</h1><p className="detail-deck">{safeSourceText(page.summary)}</p><Link className="text-link" href={related.href}>{related.label} <AcademyIcon name="arrowRight" className="size-3.5" /></Link></div>
      <TopicIllustration path={page.path} title={page.title} />
    </header>
    <div className="training-reading-layout detail-content">
      <div className="training-reading-column"><OpeningCopy page={page} detail={detail} /><ReadingSections detail={detail} /></div>
      <aside className="practice-aside"><span className="eyebrow">A gentle starting point</span><h2>Keep the next step small.</h2><p>Use these reminders to shape a short practice that suits your dog today.</p><ol>{(page.highlights ?? []).map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol><p className="practice-note">If your dog seems worried or the situation feels unsafe, pause and seek individual guidance.</p></aside>
      <div className="training-next-step"><NextStepPanel eyebrow="Continue at your pace" title="A little practice is enough for today." body="Return to the Training Library when you are ready for another topic." primary={{ label: "More training topics", href: "/training" }} secondary={{ label: "Read the guides", href: "/guides" }} /></div>
    </div>
  </article>;
}

const trainingRelated: Record<string, { label: string; href: string }> = {
  "/training/puppy-training": { label: "Explore early routines", href: "/training/toilet-training" },
  "/training/recall": { label: "Read the outdoor recall guide", href: "/guides/why-your-dog-ignores-recall-outside" },
  "/training/toilet-training": { label: "Explore puppy foundations", href: "/training/puppy-training" },
  "/training/crate-training": { label: "Explore alone-time practice", href: "/training/alone-time" },
  "/training/lead-walking": { label: "Read the first-walk guide", href: "/guides/dog-pulls-at-start-of-walk" },
  "/training/alone-time": { label: "Browse behaviour and calmness", href: "/training/behaviour-and-calmness" },
  "/training/behaviour-and-calmness": { label: "Read the training philosophy", href: "/our-story/training-philosophy" },
};

function TopicIllustration({ path, title }: { path: string; title: string }) {
  const iconNames: Record<string, AcademyIconName> = {
    puppy: "paw",
    recall: "bullseye",
    toilet: "clock",
    crate: "house",
    lead: "shoePrints",
    alone: "moon",
    calm: "heart",
  };
  const key = path.split("/").at(-1)?.replace("-training", "") ?? "calm";
  const type = key.includes("puppy") ? "puppy" : key.includes("recall") ? "recall" : key.includes("toilet") ? "toilet" : key.includes("crate") ? "crate" : key.includes("lead") ? "lead" : key.includes("alone") ? "alone" : "calm";
  return <div className={`topic-illustration topic-illustration--${type}`} aria-hidden="true"><span className="topic-illustration-ring"/><AcademyIcon name={iconNames[type]} className="" /><span className="topic-illustration-label">{title}</span></div>;
}

function PremiumPage({ page, detail }: { page: AcademyPage; detail: ArticleDetail }) {
  return <article className="detail-page detail-page--premium">
    <header className="premium-detail-hero"><div className="premium-detail-copy"><Crumb href="/premium">Puppy Pop Premium</Crumb><span className="eyebrow">Plan information</span><h1>{page.title}</h1><p className="detail-deck">{safeSourceText(page.summary)}</p><p className="premium-guardrail">Premium price, trial eligibility, plan inclusions and subscription terms are awaiting owner confirmation. Review the current in-app offer before making a decision.</p></div>
      <div className="premium-check-card"><span className="eyebrow">Before you decide</span><h2>Check the details that apply to you.</h2><ul>{(page.highlights ?? []).map((item) => <li key={item}><span aria-hidden="true"><AcademyIcon name="star" className="size-3.5" /></span>{item}</li>)}</ul><Link className="button button-gold" href="/subscription-information">Subscription guide</Link></div>
    </header>
    <div className="detail-content premium-reading-layout"><OpeningCopy page={page} detail={detail} /><ReadingSections detail={detail} /><NextStepPanel eyebrow="Take a moment to review" title="Use the terms shown in your store." body="Check the current offer, renewal details and cancellation steps for your account." primary={{ label: "Subscription information", href: "/subscription-information" }} secondary={{ label: "All Premium topics", href: "/premium" }} /></div>
  </article>;
}

function GuidePage({ page, detail }: { page: AcademyPage; detail: ArticleDetail }) {
  const related = guideRelated[page.path] ?? { label: "Browse training", href: "/training" };
  return <article className="detail-page detail-page--guide">
    <header className="guide-detail-hero"><div><Crumb href="/guides">All guides</Crumb><span className="eyebrow">Dog training guide · practical steps</span><h1>{page.title}</h1><p className="detail-deck">{safeSourceText(page.summary)}</p><span className="guide-read-label">A short, practical read for your next session</span></div><div className="guide-cover" aria-hidden="true"><span className="guide-cover-kicker">FIELD NOTES</span><AcademyIcon name="book" className="" /><span className="guide-cover-index">PUPPY POP · LEARNING TOGETHER</span></div></header>
    <div className="guide-reading-layout detail-content"><aside className="guide-aside"><span className="eyebrow">Remember</span><h2>Make the next try easier.</h2><ul>{(page.highlights ?? []).map((item) => <li key={item}>{item}</li>)}</ul><Link className="text-link" href={related.href}>{related.label} <AcademyIcon name="arrowRight" className="size-3.5" /></Link><p className="guide-note">General learning information; adapt practice to your dog and seek qualified support where needed.</p></aside><div className="guide-article"><OpeningCopy page={page} detail={detail} /><ReadingSections detail={detail} /></div></div>
    <div className="guide-endcap"><span className="eyebrow">Keep exploring</span><h2>One useful idea can shape your next walk.</h2><Link className="button" href={related.href}>{related.label}</Link><Link className="text-link" href="/guides">Browse all guides</Link></div>
  </article>;
}

const guideRelated: Record<string, { label: string; href: string }> = {
  "/guides/dog-pulls-at-start-of-walk": { label: "Lead Walking", href: "/training/lead-walking" },
  "/guides/why-your-dog-ignores-recall-outside": { label: "Recall Training", href: "/training/recall" },
  "/guides/when-to-reward-your-dog": { label: "Training Philosophy", href: "/our-story/training-philosophy" },
};

function StoryPage({ page, detail }: { page: AcademyPage; detail: ArticleDetail }) {
  if (page.path === "/meet-lux") return <LuxPage page={page} detail={detail} />;
  const isAbout = page.path === "/about";
  return <article className={`detail-page detail-page--story${isAbout ? " detail-page--about" : " detail-page--philosophy"}`}>
    <header className="story-detail-hero"><div><Crumb href="/our-story">Our Story</Crumb><span className="eyebrow">{isAbout ? "A learning place for dog people" : "Our approach to training"}</span><h1>{page.title}</h1><p className="detail-deck">{safeSourceText(page.summary)}</p>{isAbout && <p className="demo-editorial-note">Supplied About copy · legal operator, company history, team details and product statements are awaiting owner confirmation.</p>}</div>{isAbout ? <div className="story-mascot"><span className="mascot-sun"/><img src="/branding/graduate-mascot.webp" alt="Academy graduate mascot, a golden retriever puppy in a graduation cap and green bandana" width="1000" height="1039" /></div> : <div className="philosophy-emblem" aria-hidden="true"><span>Kind</span><AcademyIcon name="heart" className="" /><span>Clear</span></div>}</header>
    <div className="story-value-strip">{(page.highlights ?? []).map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><h2>{item}</h2></div>)}</div>
    <div className="detail-content story-reading"><OpeningCopy page={page} detail={detail} /><ReadingSections detail={detail} /><NextStepPanel eyebrow="Explore the Academy" title={isAbout ? "Start with one thing you would like to learn." : "Put a kind, clear step into practice."} body="See how the Academy connects goals, lessons and everyday practice." primary={{ label: "How It Works", href: "/how-it-works" }} secondary={{ label: "Training topics", href: "/training" }} /></div>
  </article>;
}

function LuxPage({ page, detail }: { page: AcademyPage; detail: ArticleDetail }) {
  return <article className="detail-page detail-page--lux"><header className="lux-detail-hero"><div><Crumb href="/our-story">Our Story</Crumb><span className="eyebrow">Meet the Academy's AI Coach</span><h1>{page.title}</h1><p className="detail-deck">{safeSourceText(page.summary)}</p><p className="content-review-note">Supplied LUX product copy · capabilities and supported inputs require verification against the current app release.</p><div className="lux-prompt-card"><span className="eyebrow">An example question</span><p>“My puppy followed the treat into a sit, then stood up. What smaller step could I practise?”</p><span className="lux-demo-label">Illustrative example · not connected to an AI service</span></div></div><div className="lux-device-stage"><PhoneShowcase screen={{ eyebrow: "LUX AI COACH", title: "Ask about a moment", subtitle: "Share what you tried and what your dog did", ctaLabel: "Ask LUX", badge: "Preview", mode: "lux" }} stepKey="meet-lux" caption="Interactive app preview · release captures pending" /></div></header>
    <div className="detail-content lux-reading"><OpeningCopy page={page} detail={detail} /><ReadingSections detail={detail} /><NextStepPanel eyebrow="Use good judgment" title="AI ideas are a starting point." body="For health, safety or serious behaviour concerns, speak with your veterinarian or a qualified professional." primary={{ label: "Explore Academy features", href: "/features" }} secondary={{ label: "Support guide", href: "/support" }} /></div>
  </article>;
}

function FaqPage({ page, detail }: { page: AcademyPage; detail: ArticleDetail }) {
  const groups = detail.faqGroups ?? [];
  return <article className="detail-page detail-page--faq"><header className="faq-detail-hero"><span className="eyebrow">Clear answers for your next step</span><h1>{page.title}</h1><p className="detail-deck">{safeSourceText(page.summary)}</p><nav className="faq-topic-nav" aria-label="FAQ topics">{groups.map((group, index) => <a key={group.title} href={`#faq-group-${index}`}>{group.title}<span>{String(group.items.length).padStart(2,"0")}</span></a>)}</nav></header><div className="faq-groups">{groups.map((group,index)=><section className="faq-group" id={`faq-group-${index}`} key={group.title}><div className="faq-group-heading"><span className="eyebrow">Questions and answers</span><h2>{group.title}</h2><span className="faq-count">{group.items.length} topics</span></div><div>{group.items.map(({question,answer})=><details key={question}><summary>{question}<span aria-hidden="true"><AcademyIcon name="plus" className="size-3.5" /></span></summary><p>{renderSourceText(safeSourceText(answer))}</p></details>)}</div></section>)}</div><div className="faq-help-band"><div><span className="eyebrow">Still looking?</span><h2>Find a safe next step.</h2><p>Support contact and legal details are awaiting owner confirmation.</p></div><Link className="button button-gold" href="/support">Visit Support</Link></div></article>;
}

function SupportPage({ page, detail }: { page: AcademyPage; detail: ArticleDetail }) {
  const supportTopics = [
    { number: "01", title: "App or lesson", copy: "Start with the in-app help option if it is available. Note the screen, device and steps involved.", href: "/faqs", link: "Browse FAQs" },
    { number: "02", title: "Subscription or billing", copy: "Use the Apple or Google account that handled the purchase to review billing and renewal terms.", href: "/subscription-information", link: "Read subscription information" },
    { number: "03", title: "Your dog's wellbeing", copy: "For sudden changes, illness, pain or serious behaviour concerns, contact your veterinarian.", href: "/our-story/training-philosophy", link: "Our training approach" },
  ];
  return <article className="detail-page detail-page--support"><header className="support-detail-hero"><div><span className="eyebrow">A helpful place to start</span><h1>{page.title}</h1><p className="detail-deck">{safeSourceText(page.summary)}</p><div className="support-status"><span aria-hidden="true"><AcademyIcon name="info" className="size-3.5" /></span><p><strong>Contact details are not verified yet.</strong> This demo does not collect messages or provide a support inbox.</p></div></div><div className="support-illustration" aria-hidden="true"><span className="support-orbit"/><AcademyIcon name="headset" className="" /><span>We’ll point you to the right next step.</span></div></header><section className="support-topic-grid" aria-label="Choose a support topic">{supportTopics.map((topic) => <article key={topic.number}><span className="support-topic-number">{topic.number}</span><h2>{topic.title}</h2><p>{topic.copy}</p><Link className="text-link" href={topic.href}>{topic.link} <AcademyIcon name="arrowRight" className="size-3.5" /></Link></article>)}</section><div className="detail-content support-reading"><OpeningCopy page={page} detail={detail} /><ReadingSections detail={detail} /><div className="support-privacy"><span className="eyebrow">Keep your information safe</span><p>Do not share passwords, sign-in codes or full payment details when asking for help.</p></div></div></article>;
}

function OpeningCopy({ page, detail, hold = false }: { page: AcademyPage; detail: ArticleDetail; hold?: boolean }) {
  return <section className="detail-opening"><span className="eyebrow">A useful place to begin</span>{hold ? <p className="content-hold-note">Supplied commercial terms are preserved in the reconciliation record and withheld here pending owner confirmation.</p> : <ContentBlocks blocks={detail.opening?.length ? detail.opening : page.paragraphs.map((text)=>({kind:"paragraph" as const,text}))} />}</section>;
}

function ReadingSections({ detail, holdCommercial = false }: { detail: ArticleDetail; holdCommercial?: boolean }) {
  return <div className="detail-sections">{detail.sections.map((section,index)=><section className="article-section" key={section.heading}><div className="article-section-heading"><span>{String(index+1).padStart(2,"0")}</span><h2>{section.heading}</h2></div>{holdCommercial ? <p className="content-hold-note">Source details for this offer are awaiting owner confirmation.</p> : <ContentBlocks blocks={section.blocks ?? []} />}{section.faqs?.length ? <div className="detail-faq-items">{section.faqs.map(({question,answer})=><details key={question}><summary><span>{safeSourceText(question)}</span><AcademyIcon name="chevronDown" className="faq-chevron size-3.5 shrink-0 text-[#8b7345] transition-transform duration-200" /></summary><p>{holdCommercial ? "Answer awaiting owner confirmation." : renderSourceText(safeSourceText(answer))}</p></details>)}</div> : null}</section>)}</div>;
}

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return <>{blocks.map((block,index)=>{
    if(block.kind==="paragraph") return <p key={`${index}-${block.text.slice(0,30)}`}>{renderSourceText(safeSourceText(block.text))}</p>;
    if(block.kind==="downloads") return <div className="source-download-actions" key={index}><DownloadActions /></div>;
    if(block.kind==="ordered"||block.kind==="bullet") { const List=block.kind==="ordered"?"ol":"ul"; return <List key={index} className="detail-bullets">{block.items.map((item,i)=><li key={i}>{renderSourceText(item)}</li>)}</List>; }
    if(block.kind==="table" && block.rows.some((row)=>row.some((cell)=>/\$\s?\d|\bfree trial\b/i.test(cell)))) return <p className="content-hold-note" key={index}>Premium prices, trial eligibility and subscription terms are awaiting owner confirmation. Check the current offer shown in the app before subscribing.</p>;
    if(block.kind==="table") return <div className="responsive-table" key={index} role="region" aria-label="Scrollable table" tabIndex={0}><table><thead><tr>{(block.rows[0]??[]).map((cell,i)=><th scope="col" key={i}>{renderSourceText(safeSourceText(cell.replace(/\s+/g," ").trim()))}</th>)}</tr></thead><tbody>{block.rows.slice(1).map((row,ri)=><tr key={ri}>{row.map((cell,ci)=><td key={ci}>{renderSourceText(safeSourceText(cell.replace(/\s+/g," ").trim()))}</td>)}</tr>)}</tbody></table></div>;
    return null;
  })}</>;
}

function NextStepPanel({ eyebrow, title, body, primary, secondary }: { eyebrow: string; title: string; body: string; primary: { label: string; href: string }; secondary: { label: string; href: string } }) {
  return <section className="detail-next-step"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{body}</p></div><div className="detail-next-actions"><Link className="button" href={primary.href}>{primary.label}</Link><Link className="text-link" href={secondary.href}>{secondary.label} <AcademyIcon name="arrowRight" className="size-3.5" /></Link></div></section>;
}

function safeSourceText(text: string) {
  if (/\$\s?\d/.test(text) || /\b\d+[- ]day (?:free )?trial\b/i.test(text)) return "Premium prices, trial eligibility and subscription terms are awaiting owner confirmation. Check the current offer shown in the app before subscribing.";
  if (/\b(?:unlimited|usage (?:allowances?|limits?)|\d+\s+(?:messages|sessions|uploads|videos|analyses)\s+per\s+(?:day|week|month))\b/i.test(text)) return "Specific app usage allowances are awaiting owner confirmation.";
  if (/Google Gemini|Gemini processes/i.test(text)) return "AI provider and processing details are awaiting owner confirmation.";
  if (/App Store and Google Play show prices in (?:your )?local currency|storefronts? (?:show|display) prices in (?:your )?local currency/i.test(text)) return "Store pricing and currency details are awaiting owner confirmation.";
  if (/The Puppy Pop (?:Pty Ltd|Academy Pty Ltd)/i.test(text)) return "Legal operator details are awaiting owner confirmation.";
  if (/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text)) return "Support contact details are awaiting owner confirmation.";
  if (/privacy policy|terms (?:of|and) (?:use|service)|account deletion/i.test(text)) return "Privacy, terms and account-deletion information are awaiting owner confirmation.";
  return text;
}

export function renderSourceText(text: string): React.ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]*\)|\*\*[^*]+\*\*)/g).map((part,index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) { if (/^\/(privacy|terms|contact|account-deletion)(?:\/|$)/i.test(match[2])) return <span className="pending-link" key={`${index}-${part}`}>{match[1]} · publication pending</span>; return match[2].startsWith("/") ? <Link key={`${index}-${part}`} href={match[2]}>{match[1]}</Link> : <a key={`${index}-${part}`} href={match[2]} target="_blank" rel="noreferrer">{match[1]}</a>; }
    if(part.startsWith("**")&&part.endsWith("**")) return <strong key={`${index}-${part}`}>{part.slice(2,-2)}</strong>;
    return part;
  });
}
