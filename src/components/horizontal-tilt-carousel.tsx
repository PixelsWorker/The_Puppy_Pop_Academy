"use client";

import { useEffect, useRef, useState } from "react";
import { PageCard } from "@/components/page-card";
import { useMotionAllowed } from "@/components/motion/motion-preference";
import type { AcademyPage } from "@/content/pages";

type Card = Pick<AcademyPage, "title" | "path" | "summary" | "group">;
type PointerDrag = { x: number; y: number; lastX: number; time: number; id: number; dragging: boolean };
type CarouselModel = {
  target: number;
  current: number;
  period: number;
  frame: number;
  last: number;
  visible: boolean;
  drag: boolean;
  velocity: number;
  dragVelocity: number;
  tilt: number;
  lastProgrammaticScroll: number;
  lastNativeScroll: number;
  nativeScrollUntil: number;
};

export function HorizontalTiltCarousel({ cards, label }: { cards: Card[]; label: string }) {
  const viewport = useRef<HTMLDivElement>(null);
  const model = useRef<CarouselModel>({ target: 0, current: 0, period: 0, frame: 0, last: 0, visible: true, drag: false, velocity: 0, dragVelocity: 0, tilt: 0, lastProgrammaticScroll: 0, lastNativeScroll: 0, nativeScrollUntil: 0 });
  const pointer = useRef<PointerDrag | null>(null);
  const suppressClick = useRef(false);
  const [active, setActive] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const { allowed } = useMotionAllowed();

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    setEnhanced(true);
    const motion = model.current;

    const measure = () => {
      const copies = element.querySelectorAll<HTMLElement>(".carousel-copy");
      if (!allowed || copies.length < 3) {
        motion.period = 0;
        motion.tilt = 0;
        motion.velocity = 0;
        motion.dragVelocity = 0;
        motion.drag = false;
        motion.target = motion.current;
        element.style.removeProperty("--card-tilt");
        return;
      }
      const period = copies[1].offsetLeft - copies[0].offsetLeft;
      if (period > 0) {
        motion.period = period;
        motion.current = period;
        motion.target = period;
        motion.velocity = 0;
        motion.dragVelocity = 0;
        motion.drag = false;
        element.scrollLeft = period;
        motion.lastProgrammaticScroll = period;
      }
    };

    const step = (time: number) => {
      motion.frame = 0;
      if (!motion.visible || !allowed) return;
      const elapsed = Math.min(40, Math.max(0, time - (motion.last || time)));
      motion.last = time;
      if (time < motion.nativeScrollUntil) {
        motion.current = element.scrollLeft;
        motion.target = motion.current;
        const nativeTilt = Math.max(-8.5, Math.min(8.5, -motion.velocity * 4.5));
        motion.tilt += (nativeTilt - motion.tilt) * (1 - Math.exp(-elapsed / 140));
        element.style.setProperty("--card-tilt", `${motion.tilt}deg`);
        if (motion.period) {
          const phase = ((motion.current - motion.period) % motion.period + motion.period) % motion.period;
          setActive(Math.round(phase / motion.period * cards.length) % cards.length);
        }
        motion.frame = requestAnimationFrame(step);
        return;
      }
      const difference = motion.target - motion.current;
      const desiredVelocity = Math.max(-1.8, Math.min(1.8, difference / 220));
      motion.velocity += (desiredVelocity - motion.velocity) * (1 - Math.exp(-elapsed / 100));
      let movement = motion.velocity * elapsed;
      if (Math.abs(difference) < 0.2 && Math.abs(motion.velocity) < 0.02) {
        motion.current = motion.target;
        motion.velocity = 0;
        movement = 0;
      } else if (difference !== 0 && Math.sign(difference) !== Math.sign(difference - movement)) {
        movement = difference;
        motion.current = motion.target;
        motion.velocity = 0;
      } else {
        motion.current += movement;
      }

      if (motion.period) {
        while (motion.current >= 2 * motion.period) {
          motion.current -= motion.period;
          motion.target -= motion.period;
        }
        while (motion.current < motion.period) {
          motion.current += motion.period;
          motion.target += motion.period;
        }
      }

      element.scrollLeft = motion.current;
      motion.lastProgrammaticScroll = motion.current;
      const targetTilt = Math.max(-8.5, Math.min(8.5, -motion.velocity * 4.5));
      motion.tilt += (targetTilt - motion.tilt) * (1 - Math.exp(-elapsed / 140));
      element.style.setProperty("--card-tilt", `${motion.tilt}deg`);

      if (motion.period) {
        const phase = ((motion.current - motion.period) % motion.period + motion.period) % motion.period;
        setActive(Math.round(phase / motion.period * cards.length) % cards.length);
      }
      if (Math.abs(motion.target - motion.current) > 0.2 || Math.abs(motion.velocity) > 0.02 || Math.abs(motion.tilt) > 0.05 || motion.drag) {
        motion.frame = requestAnimationFrame(step);
      } else {
        motion.tilt = 0;
        element.style.setProperty("--card-tilt", "0deg");
      }
    };

    const start = () => {
      if (allowed && !motion.frame && motion.visible) {
        motion.last = performance.now();
        motion.frame = requestAnimationFrame(step);
      }
    };
    const syncNativeScroll = () => {
      const actual = element.scrollLeft;
      if (allowed && motion.period && Math.abs(actual - motion.lastProgrammaticScroll) < 1.5) return;
      const now = performance.now();
      const elapsed = Math.max(16, now - (motion.lastNativeScroll || now - 16));
      let delta = actual - motion.current;
      if (motion.period) {
        if (delta > motion.period / 2) delta -= motion.period;
        if (delta < -motion.period / 2) delta += motion.period;
      }
      let current = actual;
      if (allowed && motion.period) {
        while (current < motion.period) current += motion.period;
        while (current >= 2 * motion.period) current -= motion.period;
        if (Math.abs(current - actual) > 1) {
          element.scrollLeft = current;
          motion.lastProgrammaticScroll = current;
        }
      }
      motion.current = current;
      motion.target = current;
      motion.velocity = Math.max(-1.8, Math.min(1.8, delta / elapsed));
      motion.lastNativeScroll = now;
      motion.nativeScrollUntil = now + 120;
      if (motion.period) {
        const phase = ((current - motion.period) % motion.period + motion.period) % motion.period;
        setActive(Math.round(phase / motion.period * cards.length) % cards.length);
      } else {
        const viewportLeft = element.getBoundingClientRect().left;
        const items = element.querySelectorAll<HTMLElement>('.carousel-copy[data-copy-index="1"] .carousel-item');
        let nearestIndex = 0;
        let nearestDistance = Infinity;
        items.forEach((item, index) => {
          const distance = Math.abs(item.getBoundingClientRect().left - viewportLeft);
          if (distance < nearestDistance) { nearestIndex = index; nearestDistance = distance; }
        });
        if (items.length) setActive(nearestIndex);
      }
      start();
    };
    const wheel = (event: WheelEvent) => {
      const delta = event.shiftKey && Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (!delta) return;
      event.preventDefault();
      if (allowed) { motion.target += delta; start(); }
      else { element.scrollLeft += delta; }
    };
    element.addEventListener("wheel", wheel, { passive: false });
    element.addEventListener("scroll", syncNativeScroll, { passive: true });
    const observer = new IntersectionObserver(([entry]) => {
      motion.visible = entry.isIntersecting;
      if (motion.visible) start();
      else {
        cancelAnimationFrame(motion.frame);
        motion.frame = 0;
      }
    });
    observer.observe(element);
    const initialMeasure = requestAnimationFrame(measure);
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    element.dataset.ready = "true";
    (element as HTMLDivElement & { startCarousel?: () => void }).startCarousel = start;

    return () => {
      cancelAnimationFrame(initialMeasure);
      cancelAnimationFrame(motion.frame);
      resize.disconnect();
      observer.disconnect();
      element.removeEventListener("wheel", wheel);
      element.removeEventListener("scroll", syncNativeScroll);
      delete (element as HTMLDivElement & { startCarousel?: () => void }).startCarousel;
    };
  }, [allowed, cards.length]);

  const start = () => {
    const element = viewport.current as (HTMLDivElement & { startCarousel?: () => void }) | null;
    element?.startCarousel?.();
  };

  const move = (index: number) => {
    const element = viewport.current;
    if (!element) return;
    setActive((index + cards.length) % cards.length);
    if (!allowed) { element.querySelectorAll<HTMLElement>(".carousel-copy")[0]?.querySelectorAll<HTMLElement>(".carousel-item")[(index + cards.length) % cards.length]?.scrollIntoView({ behavior: "instant", block: "nearest", inline: "start" }); return; }
    const motion = model.current;
    motion.target = motion.period + ((index + cards.length) % cards.length) * motion.period / cards.length;
    start();
  };

  return (
    <section className="tilt-carousel" aria-label={label} aria-roledescription="carousel">
      <noscript><p className="carousel-noscript">Browse the cards by scrolling horizontally. Each card links to its page.</p></noscript>
      <div
        ref={viewport}
        className="carousel-viewport"
        data-enhanced={enhanced ? "true" : undefined}
        onDragStart={(event) => event.preventDefault()}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          suppressClick.current = false;
          pointer.current = { x: event.clientX, y: event.clientY, lastX: event.clientX, time: performance.now(), id: event.pointerId, dragging: false };
        }}
        onPointerMove={(event) => {
          const drag = pointer.current;
          if (!drag || drag.id !== event.pointerId) return;
          const dx = event.clientX - drag.x;
          if (!drag.dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(event.clientY - drag.y)) {
            drag.dragging = true;
            model.current.drag = true;
            event.currentTarget.setPointerCapture(event.pointerId);
          }
          if (drag.dragging) {
            const now = performance.now();
            const movement = drag.lastX - event.clientX;
            if (allowed) {
              model.current.target += movement;
              model.current.dragVelocity = movement / Math.max(1, now - drag.time);
            } else event.currentTarget.scrollLeft += movement;
            drag.lastX = event.clientX;
            drag.time = now;
            suppressClick.current = true;
            event.currentTarget.dataset.suppressClick = "true";
            if (allowed) start();
          }
        }}
        onPointerUp={() => {
          const dragged = pointer.current?.dragging === true;
          if (pointer.current?.dragging && allowed) {
            model.current.target += model.current.dragVelocity * 180;
            start();
          }
          model.current.drag = false;
          pointer.current = null;
          if (dragged) requestAnimationFrame(() => {
            if (viewport.current) delete viewport.current.dataset.suppressClick;
            suppressClick.current = false;
          });
        }}
        onPointerCancel={(event) => {
          pointer.current = null;
          model.current.drag = false;
          suppressClick.current = false;
          delete event.currentTarget.dataset.suppressClick;
          start();
        }}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
            delete event.currentTarget.dataset.suppressClick;
          }
        }}
      >
        <div className="carousel-track">
          {(enhanced && allowed ? [0, 1, 2] : [1]).map((copy) => (
            <div className="carousel-copy" key={copy} data-copy-index={copy} aria-hidden={copy !== 1 ? true : undefined}>
              {cards.map((card, index) => (
                <div className="carousel-item" key={card.path} role="group" aria-label={`${index + 1} of ${cards.length}`}>
                  <PageCard page={card} tabIndex={copy === 1 ? undefined : -1} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-controls" hidden={!enhanced}>
        <label className="carousel-timeline-label" htmlFor="carousel-timeline">Explore cards</label>
        <div className="carousel-timeline-wrap">
          <div className="carousel-markers" aria-hidden="true">{cards.map((card) => <span key={card.path} />)}</div>
          <input id="carousel-timeline" className="carousel-timeline" type="range" min="0" max={cards.length - 1} step="1" value={active} aria-label="Carousel position" aria-valuetext={`${cards[active]?.title}, ${active + 1} of ${cards.length}`} onChange={(event) => move(Number(event.currentTarget.value))} />
          <output className="carousel-active-label" htmlFor="carousel-timeline" aria-live="polite">{cards[active]?.title}</output>
        </div>
      </div>
    </section>
  );
}
