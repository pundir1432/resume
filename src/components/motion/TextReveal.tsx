"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
  className?: string;
  wordClassName?: string;
  highlightWords?: string[];
  highlightClassName?: string;
  immediate?: boolean;
}

export function TextReveal({
  text,
  as = "h2",
  delay = 0,
  stagger = 45,
  className,
  wordClassName,
  highlightWords = [],
  highlightClassName = "bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent",
  immediate = false,
}: TextRevealProps) {
  const ref = React.useRef<HTMLElement | null>(null);
  const [visible, setVisible] = React.useState(immediate);

  React.useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = React.useMemo(() => text.split(" "), [text]);
  const Tag = as as React.ElementType;
  const highlightSet = React.useMemo(
    () => new Set(highlightWords.map((w) => w.toLowerCase())),
    [highlightWords]
  );

  return (
    <Tag ref={ref} className={cn("leading-tight tracking-tight", className)}>
      {words.map((word, idx) => {
        const clean = word.replace(/[^a-zA-Z0-9.+/-]/g, "").toLowerCase();
        const isHighlighted = highlightSet.has(clean);
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.06em]"
          >
            <span
              className={cn(
                "inline-block transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
                visible
                  ? "translate-y-0 opacity-100 blur-0"
                  : "translate-y-[105%] opacity-0 blur-[4px]",
                wordClassName,
                isHighlighted && highlightClassName
              )}
              style={{
                transitionDelay: `${delay + idx * stagger}ms`,
              }}
            >
              {word}
            </span>
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </Tag>
  );
}

export default TextReveal;
