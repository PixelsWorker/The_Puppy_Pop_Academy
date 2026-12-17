"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useMotionAllowed } from "@/components/motion/motion-preference";
import { AcademyIcon } from "@/components/icons/fa-icon";

export type PhonePreviewMode =
  | "lesson"
  | "profile"
  | "personalised"
  | "lux"
  | "camera"
  | "video"
  | "progress";

export interface PhoneScreenData {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  badge?: string;
  mode?: PhonePreviewMode;
}

interface PhoneShowcaseProps {
  screen: PhoneScreenData;
  stepKey: string | number;
  caption?: string;
}

function inferMode(screen: PhoneScreenData, stepKey: string | number): PhonePreviewMode {
  if (screen.mode) return screen.mode;
  const key = String(stepKey).toLowerCase();
  if (key.includes("lux")) return "lux";
  if (key.includes("camera") || key.includes("step-3")) return "camera";
  if (key.includes("video")) return "video";
  if (key.includes("progress") || key.includes("step-5")) return "progress";
  if (key.includes("step-1") || key.includes("profile")) return "profile";
  if (key.includes("personalised") || key.includes("step-2")) return "personalised";
  if (key.includes("step-4")) return "lux";
  return "lesson";
}

const PERSONALISED_GOALS = [
  {
    label: "Calm walks",
    title: "Loose-lead doorway steps",
    duration: "5 min · Indoor",
    steps: ["Cue once calmly", "Reward at your side", "End on a win"],
    defaultChecked: [true, true, false] as [boolean, boolean, boolean],
  },
  {
    label: "Recall",
    title: "Kitchen-to-garden recall",
    duration: "4 min · Garden",
    steps: ["Call name cheerfully", "Mark turn toward you", "End on a win"],
    defaultChecked: [true, false, false] as [boolean, boolean, boolean],
  },
  {
    label: "Settle",
    title: "Evening mat settle",
    duration: "5 min · Living room",
    steps: ["Guide onto mat", "Reward calm chin drop", "End on a win"],
    defaultChecked: [true, true, false] as [boolean, boolean, boolean],
  },
] as const;

const LUX_PROMPTS = [
  {
    chip: "Puppy pops up",
    question: "My puppy sits when I reach for a treat, then pops back up before I reward.",
    reply: "Say “yes” the instant they sit, before your hand reaches your pocket. Deliver the treat low to the floor.",
    steps: ["1. Mark sit", "2. Reach", "3. Treat low"],
  },
  {
    chip: "Pulls at gate",
    question: "My dog walks calmly inside, then pulls as soon as we open the front gate.",
    reply: "Start one step inside the doorway. Reward two calm steps before opening the gate a little wider.",
    steps: ["1. Pause at threshold", "2. Reward 2 steps", "3. Open gate"],
  },
] as const;

const CAMERA_CUES = [
  { cue: "Sit", timing: "0.7s reward timing", status: "Clear cue · Calm posture" },
  { cue: "Look", timing: "0.5s reward timing", status: "Eye contact held" },
  { cue: "Come", timing: "1.1s recall turn", status: "Returned to hand" },
] as const;

export function PhoneShowcase({ screen, stepKey, caption }: PhoneShowcaseProps) {
  const { allowed } = useMotionAllowed();
  const mode = inferMode(screen, stepKey);

  const [goalIndex, setGoalIndex] = useState(0);
  const [promptIndex, setPromptIndex] = useState(0);
  const [cueIndex, setCueIndex] = useState(0);
  const [checkedByGoal, setCheckedByGoal] = useState<Array<[boolean, boolean, boolean]>>(() =>
    PERSONALISED_GOALS.map((goal) => [...goal.defaultChecked] as [boolean, boolean, boolean])
  );

  const activeGoal = PERSONALISED_GOALS[goalIndex];
  const activeChecks = checkedByGoal[goalIndex] ?? [true, false, false];
  const completedCount = activeChecks.filter(Boolean).length;
  const progressPercent = Math.round((completedCount / activeGoal.steps.length) * 100);
  const activePrompt = LUX_PROMPTS[promptIndex];
  const activeCue = CAMERA_CUES[cueIndex];

  const toggleStep = (stepIdx: number) => {
    setCheckedByGoal((prev) =>
      prev.map((goalChecks, gIdx) =>
        gIdx === goalIndex
          ? (goalChecks.map((val, sIdx) => (sIdx === stepIdx ? !val : val)) as [boolean, boolean, boolean])
          : goalChecks
      )
    );
  };

  return (
    <div className="phone-showcase" aria-label={`Interactive app preview: ${screen.title}`}>
      <div className="phone-device">
        <div className="phone-notch" aria-hidden="true" />
        <div className="phone-statusbar" aria-hidden="true">
          <span>9:41</span>
          <span className="phone-statusbar-icons">
            <i className="phone-signal" />
            <i className="phone-battery" />
          </span>
        </div>

        <div className="phone-app-bar">
          <span className="phone-app-brand">
            <img src="/branding/academy-mark.webp" alt="" width="18" height="18" />
            <span>Puppy Pop</span>
          </span>
          {screen.badge && <span className="phone-badge">{screen.badge}</span>}
        </div>

        <div className="phone-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${stepKey}-${mode}`}
              className="phone-screen-inner"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              exit={allowed ? { opacity: 0, y: -6 } : undefined}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {mode === "personalised" || mode === "lesson" ? (
                <div className="phone-ui-stack">
                  <div className="phone-dog-row">
                    <span className="phone-avatar">
                      <AcademyIcon name="paw" className="size-3.5" />
                    </span>
                    <div>
                      <span className="phone-label">{screen.eyebrow}</span>
                      <strong className="phone-dog-name">Milo · 5 mo Golden</strong>
                    </div>
                  </div>

                  <div className="phone-mini-tabs" role="tablist" aria-label="Choose goal preview">
                    {PERSONALISED_GOALS.map((goal, idx) => (
                      <button
                        key={goal.label}
                        type="button"
                        role="tab"
                        aria-selected={goalIndex === idx}
                        onClick={() => setGoalIndex(idx)}
                        className={`phone-mini-tab ${goalIndex === idx ? "is-active" : ""}`}
                      >
                        {goal.label}
                      </button>
                    ))}
                  </div>

                  <div className="phone-lesson-card">
                    <div className="flex items-center justify-between gap-2">
                      <span className="phone-lesson-meta">{activeGoal.duration}</span>
                      <span className="text-[0.6rem] font-bold text-[#075B45] tabular-nums">
                        {completedCount}/3 done
                      </span>
                    </div>
                    <strong className="phone-title">
                      {mode === "lesson" && goalIndex === 0 ? screen.title : activeGoal.title}
                    </strong>
                    <div className="phone-progress-track" aria-hidden="true">
                      <span style={{ width: `${Math.max(12, progressPercent)}%` }} />
                    </div>
                  </div>

                  <ul className="phone-checklist">
                    {activeGoal.steps.map((label, idx) => (
                      <li key={`${activeGoal.label}-${label}`}>
                        <button
                          type="button"
                          onClick={() => toggleStep(idx)}
                          className={`phone-check-btn ${activeChecks[idx] ? "is-checked" : ""}`}
                          aria-pressed={activeChecks[idx]}
                        >
                          <span aria-hidden="true">
                            {activeChecks[idx] ? <AcademyIcon name="check" className="size-2.5" /> : null}
                          </span>
                          {label}
                        </button>
                      </li>
                    ))}
                  </ul>

                  <span className="phone-button">
                    {completedCount === 3 ? (
                      <>
                        <span>Session complete</span>
                        <AcademyIcon name="check" className="size-3" />
                      </>
                    ) : (
                      screen.ctaLabel
                    )}
                  </span>
                </div>
              ) : mode === "lux" ? (
                <div className="phone-ui-stack">
                  <div className="phone-dog-row">
                    <span className="phone-avatar phone-avatar--navy">
                      <AcademyIcon name="sparkles" className="size-3.5" />
                    </span>
                    <div>
                      <span className="phone-label">LUX AI COACH</span>
                      <strong className="phone-dog-name">Reward-based guidance</strong>
                    </div>
                  </div>

                  <div className="phone-mini-tabs" role="group" aria-label="Sample training questions">
                    {LUX_PROMPTS.map((item, idx) => (
                      <button
                        key={item.chip}
                        type="button"
                        onClick={() => setPromptIndex(idx)}
                        className={`phone-mini-tab ${promptIndex === idx ? "is-active" : ""}`}
                      >
                        {item.chip}
                      </button>
                    ))}
                  </div>

                  <div className="phone-chat-user">
                    <p>{activePrompt.question}</p>
                  </div>

                  <div className="phone-chat-lux">
                    <span className="phone-chat-sender">LUX suggestion</span>
                    <p>{activePrompt.reply}</p>
                    <div className="phone-step-chips">
                      {activePrompt.steps.map((step) => (
                        <span key={step}>{step}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : mode === "camera" ? (
                <div className="phone-ui-stack">
                  <div className="phone-viewfinder">
                    <img
                      src="/images/home/training-moment.webp"
                      alt="Dog looking toward a handler's hand during a camera-guided practice session"
                    />
                    <div className="phone-viewfinder-hud">
                      <span className="phone-hud-tag">Live cue: {activeCue.cue}</span>
                      <span className="phone-hud-score">{activeCue.timing}</span>
                    </div>
                  </div>
                  <div className="phone-mini-tabs" role="group" aria-label="Preview detected cues">
                    {CAMERA_CUES.map((item, idx) => (
                      <button
                        key={item.cue}
                        type="button"
                        onClick={() => setCueIndex(idx)}
                        className={`phone-mini-tab ${cueIndex === idx ? "is-active" : ""}`}
                      >
                        {item.cue}
                      </button>
                    ))}
                  </div>
                  <div className="phone-lesson-card">
                    <span className="phone-lesson-meta">Real-time cue coaching</span>
                    <strong className="phone-title">{activeCue.status}</strong>
                  </div>
                  <span className="phone-button">{screen.ctaLabel}</span>
                </div>
              ) : mode === "video" ? (
                <div className="phone-ui-stack">
                  <div className="phone-viewfinder">
                    <img
                      src="/images/home/hero-walk.webp"
                      alt="Person and dog practising a loose-lead walk on a trail"
                    />
                    <div className="phone-viewfinder-hud">
                      <span className="phone-hud-tag">0:04 · Cue given</span>
                      <span className="phone-hud-score">0:06 · Reward</span>
                    </div>
                  </div>
                  <div className="phone-lesson-card">
                    <span className="phone-lesson-meta">Moment review</span>
                    <strong className="phone-title">{screen.title}</strong>
                    <p className="phone-subtitle">Mark 1s earlier while the lead stays soft.</p>
                  </div>
                  <span className="phone-button">{screen.ctaLabel}</span>
                </div>
              ) : mode === "progress" ? (
                <div className="phone-ui-stack">
                  <div>
                    <span className="phone-label">{screen.eyebrow}</span>
                    <strong className="phone-title">{screen.title}</strong>
                  </div>
                  <div className="phone-stat-grid">
                    <div>
                      <strong className="tabular-nums">4</strong>
                      <span>Sessions</span>
                    </div>
                    <div>
                      <strong className="tabular-nums">5m</strong>
                      <span>Avg. length</span>
                    </div>
                  </div>
                  <div className="phone-skill-bars">
                    <div>
                      <span>Indoor recall</span>
                      <div><i style={{ width: "86%" }} /></div>
                    </div>
                    <div>
                      <span>Doorway pause</span>
                      <div><i style={{ width: "64%" }} /></div>
                    </div>
                    <div>
                      <span>Loose lead</span>
                      <div><i style={{ width: "52%" }} /></div>
                    </div>
                  </div>
                  <span className="phone-button">{screen.ctaLabel}</span>
                </div>
              ) : (
                <div className="phone-ui-stack">
                  <div className="phone-dog-row">
                    <span className="phone-avatar">
                      <AcademyIcon name="paw" className="size-3.5" />
                    </span>
                    <div>
                      <span className="phone-label">{screen.eyebrow}</span>
                      <strong className="phone-dog-name">Your dog’s profile</strong>
                    </div>
                  </div>
                  <div className="phone-lesson-card">
                    <span className="phone-lesson-meta">Age · 16 weeks</span>
                    <strong className="phone-title">{screen.title}</strong>
                    <p className="phone-subtitle">{screen.subtitle}</p>
                  </div>
                  <div className="phone-skill-bars">
                    <div>
                      <span>Goal: Calm walks &amp; recall</span>
                      <div><i style={{ width: "40%" }} /></div>
                    </div>
                  </div>
                  <span className="phone-button">{screen.ctaLabel}</span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      {caption && <span className="placeholder-caption">{caption}</span>}
    </div>
  );
}
