"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ScrollParallaxProps {
  children: React.ReactNode;
  /** Vertical travel factor: negative moves upward faster, positive lags subtly. */
  speed?: number;
  /** Optional subtle scale interpolation [startScale, endScale] across viewport pass. */
  scaleRange?: [number, number];
  /** Optional subtle rotation [startDeg, endDeg] across viewport pass. */
  rotateRange?: [number, number];
  className?: string;
}

export function ScrollParallax({
  children,
  speed = -0.05,
  scaleRange,
  rotateRange,
  className,
}: ScrollParallaxProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let inView = false;

    const update = () => {
      raf = 0;
      if (window.innerWidth < 768) {
        el.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Normalized progress [-1 .. +1] centered at viewport middle
      const center = rect.top + rect.height / 2;
      const norm = Math.max(-1, Math.min(1, (center - vh / 2) / (vh * 0.7)));
      // Normalized 0..1 across viewport entry->exit
      const t = (1 - norm) * 0.5;

      const ty = norm * speed * 280;
      const scale = scaleRange
        ? scaleRange[0] + (scaleRange[1] - scaleRange[0]) * t
        : 1;
      const rot = rotateRange
        ? rotateRange[0] + (rotateRange[1] - rotateRange[0]) * t
        : 0;

      el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
    };

    const onScroll = () => {
      if (inView && !raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) update();
      },
      { rootMargin: "120px 0px 120px 0px" }
    );

    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [speed, scaleRange, rotateRange]);

  return (
    <div ref={wrapRef} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

export default ScrollParallax;
