"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "home", code: "01", label: "Intro" },
  { id: "about", code: "02", label: "About" },
  { id: "experience", code: "03", label: "Journey" },
  { id: "skills", code: "04", label: "Skills" },
  { id: "projects", code: "05", label: "Projects" },
  { id: "services", code: "06", label: "Services" },
  { id: "contact", code: "07", label: "Contact" },
];

export function ScrollStoryRail() {
  const [activeId, setActiveId] = React.useState("home");

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0.01 }
    );

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside
      aria-label="Section Chapters"
      className="pointer-events-auto fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {CHAPTERS.map((ch) => {
        const active = activeId === ch.id;
        return (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            onClick={(e) => jumpTo(e, ch.id)}
            className="group flex items-center gap-2.5 no-underline"
          >
            <span
              className={cn(
                "font-mono text-[10px] tracking-widest uppercase transition-all duration-300",
                active
                  ? "translate-x-0 text-lime-300 opacity-100"
                  : "translate-x-2 text-zinc-500 opacity-0 group-hover:translate-x-0 group-hover:text-zinc-300 group-hover:opacity-100"
              )}
            >
              {ch.code} {ch.label}
            </span>
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                active
                  ? "h-2.5 w-2.5 bg-lime-400 shadow-[0_0_12px_rgba(158,255,31,0.95)]"
                  : "h-1.5 w-1.5 bg-white/25 group-hover:scale-125 group-hover:bg-lime-300/70"
              )}
            />
          </a>
        );
      })}
    </aside>
  );
}

export default ScrollStoryRail;
