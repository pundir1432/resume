"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type RevealVariant =
  | "fade-up"
  | "fade-in"
  | "slide-left"
  | "slide-right"
  | "scale"
  | "blur"
  | "flip-up"
  | "zoom-blur"
  | "skew-up";

export interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  threshold?: number;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

const HIDDEN_STYLE: Record<RevealVariant, React.CSSProperties> = {
  "fade-up": {
    opacity: 0,
    transform: "translate3d(0, 28px, 0)",
  },
  "fade-in": {
    opacity: 0,
  },
  "slide-left": {
    opacity: 0,
    transform: "translate3d(-34px, 0, 0)",
  },
  "slide-right": {
    opacity: 0,
    transform: "translate3d(34px, 0, 0)",
  },
  scale: {
    opacity: 0,
    transform: "scale(0.93)",
  },
  blur: {
    opacity: 0,
    filter: "blur(12px)",
    transform: "translate3d(0, 18px, 0)",
  },
  "flip-up": {
    opacity: 0,
    transform: "perspective(1000px) rotateX(12deg) translate3d(0, 32px, 0)",
  },
  "zoom-blur": {
    opacity: 0,
    filter: "blur(10px)",
    transform: "scale(0.9) translate3d(0, 20px, 0)",
  },
  "skew-up": {
    opacity: 0,
    transform: "translate3d(0, 32px, 0) skewY(2.5deg)",
  },
};

const VISIBLE_STYLE: React.CSSProperties = {
  opacity: 1,
  filter: "blur(0px)",
  transform:
    "perspective(1000px) rotateX(0deg) translate3d(0, 0, 0) scale(1) skewY(0deg)",
};

export function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 700,
  threshold = 0.12,
  className,
  as = "div",
}: RevealProps) {
  const ref = React.useRef<HTMLElement | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const revealIfInView = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 1.06 && rect.bottom >= -120) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfInView()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
            break;
          }
        }
      },
      { threshold: Math.min(threshold, 0.04), rootMargin: "80px 0px 80px 0px" }
    );

    observer.observe(el);

    const onScroll = () => {
      if (revealIfInView()) {
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [threshold]);

  const Component = as as React.ElementType;

  return (
    <Component
      ref={ref}
      className={cn(
        "transition-[transform,opacity,filter] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        className
      )}
      style={{
        ...(visible ? VISIBLE_STYLE : HIDDEN_STYLE[variant]),
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </Component>
  );
}

export default Reveal;
