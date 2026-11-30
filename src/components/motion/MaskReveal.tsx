"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface MaskRevealProps {
  children: React.ReactNode;
  direction?: "up" | "left" | "right" | "center";
  delay?: number;
  duration?: number;
  className?: string;
}

const CLIP_HIDDEN: Record<NonNullable<MaskRevealProps["direction"]>, string> = {
  up: "inset(18% 0% 0% 0% round 16px)",
  left: "inset(0% 18% 0% 0% round 16px)",
  right: "inset(0% 0% 0% 18% round 16px)",
  center: "inset(10% 10% 10% 10% round 24px)",
};

export function MaskReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 850,
  className,
}: MaskRevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setRevealed(true);
      return;
    }

    const revealIfInView = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 1.08 && rect.bottom >= -120) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (revealIfInView()) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
    );
    io.observe(el);

    const onScroll = () => {
      if (revealIfInView()) {
        window.removeEventListener("scroll", onScroll);
        io.disconnect();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden transition-[clip-path,transform,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[clip-path,transform,opacity]",
        className
      )}
      style={{
        clipPath: revealed
          ? "inset(0% 0% 0% 0% round 0px)"
          : CLIP_HIDDEN[direction],
        opacity: revealed ? 1 : 0,
        transform: revealed ? "scale(1)" : "scale(0.97)",
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default MaskReveal;
