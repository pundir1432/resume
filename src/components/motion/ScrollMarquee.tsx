"use client";

import * as React from "react";
import { SKILLS } from "@/data/portfolio";

export function ScrollMarquee() {
  const trackRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let offset = 0;
    let lastScrollY = window.scrollY;
    let velocityBoost = 0;
    let raf = 0;
    let lastTime = performance.now();
    let inView = true;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY;
      lastScrollY = y;
      velocityBoost = Math.max(-180, Math.min(180, velocityBoost + delta * 1.6));
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(track);

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      if (inView && document.visibilityState === "visible") {
        // Base smooth drift + scroll-reactive momentum
        const speed = 34 + velocityBoost;
        offset -= speed * dt;
        velocityBoost *= Math.pow(0.06, dt);

        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          if (offset <= -halfWidth) offset += halfWidth;
          if (offset > 0) offset -= halfWidth;
        }
        track.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0)`;
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const items = React.useMemo(() => [...SKILLS, ...SKILLS], []);

  return (
    <div
      aria-label="Technologies marquee"
      className="relative w-full overflow-hidden border-y border-lime-400/15 bg-zinc-950/60 py-3.5 backdrop-blur-md"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
      }}
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-6 will-change-transform"
      >
        {items.map((skill, idx) => (
          <div
            key={`${skill.name}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2.5 text-xs font-medium text-zinc-300"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: skill.accent,
                boxShadow: `0 0 8px ${skill.accent}`,
              }}
            />
            <span className="font-mono tracking-wide">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ScrollMarquee;
