"use client";

import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

const SIZE = 52; // button diameter (px)
const STROKE = 3; // ring thickness (px)
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SHOW_AFTER = 100; // px scrolled before the button fades in

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0); // 0 → 1
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = doc.scrollHeight - window.innerHeight;

      setProgress(maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0);
      setVisible(scrollTop > SHOW_AFTER);
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={scrollToTop}
      style={{ width: SIZE, height: SIZE }}
      className={`fixed bottom-6 right-6 z-40 flex cursor-pointer items-center justify-center rounded-full bg-[#020E1C] shadow-[0_6px_20px_rgba(15,102,234,0.35)] transition-all duration-300 hover:scale-105 sm:bottom-8 sm:right-8 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Progress ring */}
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth={STROKE}
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#0F66EA"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>

      {/* Arrow */}
      <Icon
        icon="material-symbols:arrow-downward-rounded"
        className="relative h-6 w-6 text-white"
      />
    </button>
  );
}