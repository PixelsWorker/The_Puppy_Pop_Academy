"use client";

import { useState } from "react";
import Link from "next/link";
import type { PhoneScreenData } from "@/components/ui/phone-showcase";
import { PhoneShowcase } from "@/components/ui/phone-showcase";

export interface WalkthroughStep {
  title: string;
  body: string;
  screen: PhoneScreenData;
}

export function Walkthrough({ steps }: { steps: WalkthroughStep[] }) {
  const [active, setActive] = useState(0);
  const currentStep = steps[active] ?? steps[0];

  return (
    <div className="walkthrough-grid">
      <ol className="walkthrough-timeline">
        {steps.map((step, index) => {
          const isActive = active === index;
          return (
            <li
              key={step.title}
              className={`walkthrough-step${isActive ? " is-active" : ""}`}
            >
              <div className="walkthrough-step-card">
                <button
                  type="button"
                  className="walkthrough-step-trigger"
                  aria-pressed={isActive}
                  onClick={() => setActive(index)}
                >
                  <span className="step-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="walkthrough-step-title">
                    <h3>{step.title}</h3>
                    <span className="walkthrough-step-state">
                      {isActive ? "Previewing" : "View step"}
                    </span>
                  </span>
                </button>
                <p className="walkthrough-step-body">{renderStepText(step.body)}</p>
              </div>

              {isActive && (
                <div className="walkthrough-mobile-preview">
                  <PhoneShowcase
                    screen={step.screen}
                    stepKey={`mobile-step-${index + 1}`}
                    caption="Interactive preview · release screens pending"
                  />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {currentStep && (
        <div className="walkthrough-desktop-preview">
          <div className="walkthrough-sticky">
            <PhoneShowcase
              screen={currentStep.screen}
              stepKey={`step-${active + 1}`}
              caption={`Step ${active + 1} preview · release screens pending`}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function renderStepText(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]*\)|\*\*[^*]+\*\*)/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return link[2].startsWith("/") ? (
        <Link key={`${index}-${part}`} href={link[2]} onClick={(event) => event.stopPropagation()}>
          {link[1]}
        </Link>
      ) : (
        <a key={`${index}-${part}`} href={link[2]} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>
          {link[1]}
        </a>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={`${index}-${part}`}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}
