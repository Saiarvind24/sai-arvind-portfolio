import React, { useRef, useState, useEffect } from "react";

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789$#%&/<>_*=+{}[]|";

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Fire once when the element scrolls into view */
function useInViewOnce(ref, rootMargin = "-8% 0px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin, threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

function scrambleString(target, revealCount) {
  let out = "";
  for (let i = 0; i < target.length; i++) {
    const ch = target[i];
    if (ch === " " || ch === "\n" || ch === " ") {
      out += ch;
      continue;
    }
    out += i < revealCount ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
  }
  return out;
}

/* Decodes random glyphs into the final text when it enters view */
export function ScrambleText({
  text,
  as: Tag = "span",
  className,
  duration = 820,
  delay = 0,
  trigger = "view",
}) {
  const ref = useRef(null);
  const inView = useInViewOnce(ref);
  const active = trigger === "mount" ? true : inView;
  const [display, setDisplay] = useState(() =>
    prefersReduced() ? text : scrambleString(text, 0)
  );

  useEffect(() => {
    if (!active) return;
    if (prefersReduced()) {
      setDisplay(text);
      return;
    }
    let raf;
    const startAt = performance.now() + delay;
    const loop = (now) => {
      const t = Math.min(1, Math.max(0, (now - startAt) / duration));
      const reveal = Math.floor(t * text.length);
      setDisplay(scrambleString(text, reveal));
      if (t < 1) {
        raf = requestAnimationFrame(loop);
      } else {
        setDisplay(text);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, text, duration, delay]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {display}
    </Tag>
  );
}

/* Types text character by character with a blinking cursor */
export function TypeLine({
  text,
  className,
  speed = 48,
  startDelay = 0,
  showCursor = true,
}) {
  const ref = useRef(null);
  const inView = useInViewOnce(ref);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced()) {
      setCount(text.length);
      setDone(true);
      return;
    }
    let stepTimer;
    let i = 0;
    const startTimer = setTimeout(function step() {
      i += 1;
      setCount(i);
      if (i < text.length) {
        stepTimer = setTimeout(step, speed);
      } else {
        setDone(true);
      }
    }, startDelay);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(stepTimer);
    };
  }, [inView, text, speed, startDelay]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.slice(0, count)}
      {showCursor && <span className="blink-cursor" data-done={done} />}
    </span>
  );
}
