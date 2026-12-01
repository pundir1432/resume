"use client";

import * as React from "react";
import Image from "next/image";
import { PROFILE, SKILLS, type SkillItem } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDivider from "@/components/ui/SectionDivider";
import Reveal from "@/components/motion/Reveal";
import MaskReveal from "@/components/motion/MaskReveal";
import ScrollParallax from "@/components/motion/ScrollParallax";
import SkillCard from "@/components/SkillCard";
import { cn } from "@/lib/utils";

type FilterCategory = "All" | SkillItem["category"];

const CATEGORIES: FilterCategory[] = [
  "All",
  "Frontend",
  "Frameworks",
  "UI",
  "State Management",
  "API",
  "Tools",
];

const CORE_HIGHLIGHT_SET = new Set([
  "React.js",
  "Next.js",
  "JavaScript (ES6+)",
  "Redux",
]);

export function Skills() {
  const [activeCategory, setActiveCategory] =
    React.useState<FilterCategory>("All");
  const [renderedCategory, setRenderedCategory] =
    React.useState<FilterCategory>("All");
  const [gridPhase, setGridPhase] = React.useState<"idle" | "exiting" | "entering">(
    "idle"
  );

  // Sliding tab indicator refs
  const tabListRef = React.useRef<HTMLDivElement>(null);
  const tabRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const indicatorRef = React.useRef<HTMLSpanElement>(null);
  const timerRef = React.useRef<number | null>(null);

  const updateIndicator = React.useCallback((cat: FilterCategory) => {
    const btn = tabRefs.current[cat];
    const indicator = indicatorRef.current;
    if (!btn || !indicator) return;
    indicator.style.transform = `translate3d(${btn.offsetLeft}px, ${btn.offsetTop}px, 0)`;
    indicator.style.width = `${btn.offsetWidth}px`;
    indicator.style.height = `${btn.offsetHeight}px`;
    indicator.style.opacity = "1";
  }, []);

  React.useLayoutEffect(() => {
    updateIndicator(activeCategory);
  }, [activeCategory, updateIndicator]);

  React.useEffect(() => {
    const onResize = () => updateIndicator(activeCategory);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [activeCategory, updateIndicator]);

  const handleCategoryChange = (cat: FilterCategory) => {
    if (cat === activeCategory) return;
    setActiveCategory(cat);

    if (timerRef.current) window.clearTimeout(timerRef.current);

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setRenderedCategory(cat);
      setGridPhase("idle");
      return;
    }

    // Two-phase transition: Old cards fade/blur/drop -> New cards enter staggered
    setGridPhase("exiting");
    timerRef.current = window.setTimeout(() => {
      setRenderedCategory(cat);
      setGridPhase("entering");
      timerRef.current = window.setTimeout(() => {
        setGridPhase("idle");
      }, 450);
    }, 180);
  };

  const filtered = React.useMemo(() => {
    if (renderedCategory === "All") return SKILLS;
    return SKILLS.filter((s) => s.category === renderedCategory);
  }, [renderedCategory]);

  return (
    <section id="skills" className="relative py-14 sm:py-24 lg:py-28">
      <SectionDivider className="mx-auto mb-12 sm:mb-16 lg:mb-20 max-w-6xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeading
              chapter="04"
              eyebrow="Technical Skills"
              title="Technologies from my CV"
              highlightWords={["Technologies"]}
              description="Interactive overview of the frontend, UI, state management, real-time WebSocket, payment API, and backend tools I use."
              className="mb-4 md:mb-4"
            />

            {/* Sliding Pill Category Navigation */}
            <Reveal variant="fade-up" delay={140} duration={600}>
              <div
                ref={tabListRef}
                role="tablist"
                aria-label="Filter skills by category"
                className="no-scrollbar relative flex w-full flex-nowrap gap-1.5 overflow-x-auto rounded-2xl border border-white/10 bg-zinc-950/80 p-1.5 backdrop-blur-xl sm:inline-flex sm:w-auto sm:flex-wrap sm:overflow-visible"
              >
                {/* Moving Neon Green Active Pill */}
                <span
                  ref={indicatorRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 rounded-xl bg-lime-400 shadow-[0_0_24px_-4px_rgba(163,230,53,0.65)] transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ opacity: 0 }}
                />

                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  const count =
                    category === "All"
                      ? SKILLS.length
                      : SKILLS.filter((s) => s.category === category).length;

                  return (
                    <button
                      key={category}
                      ref={(el) => {
                        tabRefs.current[category] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(category)}
                      className={cn(
                        "relative z-10 inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer",
                        isActive
                          ? "text-zinc-950 font-semibold"
                          : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                      )}
                    >
                      <span>{category}</span>
                      <span
                        className={cn(
                          "font-mono text-[10px]",
                          isActive ? "text-zinc-900/80" : "text-zinc-500"
                        )}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Subtle Real Portrait Cutout Integration in Skills Header */}
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <ScrollParallax speed={-0.035}>
              <MaskReveal direction="center" delay={180} duration={850}>
                <div className="group relative flex h-44 w-56 items-end justify-center overflow-hidden rounded-2xl border border-lime-400/15 bg-[radial-gradient(circle_at_50%_40%,rgba(163,230,53,0.14),rgba(8,11,9,0.92)_75%)] backdrop-blur-md">
                  <Image
                    src={PROFILE.skillsCutoutUrl}
                    alt={PROFILE.name}
                    width={300}
                    height={575}
                    loading="eager"
                    className="h-[94%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_12px_25px_rgba(163,230,53,0.2)] transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1"
                    style={{
                      maskImage:
                        "linear-gradient(to bottom, #000 0%, #000 72%, transparent 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, #000 0%, #000 72%, transparent 100%)",
                    }}
                  />
                  <span className="absolute right-3 bottom-2.5 rounded-full border border-lime-400/25 bg-black/70 px-2.5 py-0.5 font-mono text-[10px] text-lime-300 backdrop-blur-md">
                    {filtered.length} skills
                  </span>
                </div>
              </MaskReveal>
            </ScrollParallax>
          </div>
        </div>

        {/* Animated Layout Grid (exits with blur/drop -> rearranges & staggers in) */}
        <div
          className={cn(
            "mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4",
            "transition-all duration-200 ease-out"
          )}
        >
          {filtered.map((skill, idx) => {
            const isFeatured =
              renderedCategory === "All" && CORE_HIGHLIGHT_SET.has(skill.name);
            return (
              <div
                key={`${renderedCategory}-${skill.name}`}
                className={cn(
                  "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
                  isFeatured && "col-span-2 sm:col-span-2 lg:col-span-2",
                  gridPhase === "exiting"
                    ? "translate-y-3 scale-[0.96] opacity-0 blur-[8px]"
                    : "translate-y-0 scale-100 opacity-100 blur-0"
                )}
                style={{
                  transitionDelay:
                    gridPhase === "exiting"
                      ? "0ms"
                      : `${Math.min(idx * 35, 340)}ms`,
                }}
              >
                <SkillCard skill={skill} featured={isFeatured} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
