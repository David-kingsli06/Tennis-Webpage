"use client";

import React, { useEffect, useRef, useState } from "react";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { target: 18, suffix: "K+", label: "Training Sessions" },
  { target: 12, suffix: "+", label: "Sports Programs" },
  { target: 25, suffix: "+", label: "Professional Coaches" },
  { target: 100, suffix: "%", label: "Commitment to Progress" },
];

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>(() =>
    STATS.map((s) => s.target)
  );
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimatedRef.current) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const duration = 900;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setCounts(STATS.map((stat) => Math.round(stat.target * eased)));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setCounts(STATS.map((stat) => stat.target));
        }
      };

      setCounts(STATS.map(() => 0));
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="coaching"
      ref={sectionRef}
      data-reveal=""
      className="scroll-mt-20 mt-10 max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:gap-0">
        {STATS.map((stat, index) => (
          <div
            key={stat.label}
            className={`flex flex-col justify-center ${
              index > 0
                ? "lg:border-l lg:border-[#e4e2e3] lg:pl-10 lg:min-h-[60px]"
                : "lg:min-h-[60px]"
            }`}
          >
            <div className="text-[36px] md:text-[42px] font-bold tracking-[-0.02em] leading-[1.05] text-[#0b0b0b] tabular-nums">
              {counts[index]}
              {stat.suffix}
            </div>
            <div className="mt-1.5 text-[16px] md:text-[18px] leading-[1.3] text-[#3e3e3f]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
