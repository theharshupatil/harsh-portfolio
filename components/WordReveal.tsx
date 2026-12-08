"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/*
 * A paragraph whose words light up as it scrolls through the viewport.
 * Words wrapped in *asterisks* are set in the serif italic.
 */
export default function WordReveal({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top of the paragraph reaches 85% of the viewport, 1 when its bottom reaches 45%
      const start = vh * 0.85;
      const end = vh * 0.45;
      const progress = (start - rect.top) / (start - end + rect.height);
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, progress))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <p className="word-reveal" ref={ref} style={{ ["--n" as string]: words.length } as CSSProperties}>
      {words.map((word, i) => {
        const serif = word.startsWith("*");
        const clean = word.replace(/\*/g, "");
        return (
          <span
            className={serif ? "w w-serif" : "w"}
            key={`${word}-${i}`}
            style={{ ["--i" as string]: i } as CSSProperties}
          >
            {clean}{" "}
          </span>
        );
      })}
    </p>
  );
}
