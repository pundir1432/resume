"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function SectionDivider({ className }: { className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "relative mx-auto mb-20 h-px max-w-6xl overflow-hidden bg-white/[0.06]",
        className
      )}
    >
      <div
        className={cn(
          "h-full w-full origin-center bg-gradient-to-r from-transparent via-lime-400/55 to-transparent transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
          active ? "scale-x-100" : "scale-x-0"
        )}
      />
    </div>
  );
}

export default SectionDivider;
