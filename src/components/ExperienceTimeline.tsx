"use client";

import * as React from "react";
import Image from "next/image";
import { Briefcase, Calendar, MapPin, GraduationCap } from "lucide-react";
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  calculateExperienceDuration,
} from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDivider from "@/components/ui/SectionDivider";
import Reveal from "@/components/motion/Reveal";
import ScrollParallax from "@/components/motion/ScrollParallax";
import SpotlightCard from "@/components/motion/SpotlightCard";

export function ExperienceTimeline() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const lineRef = React.useRef<HTMLDivElement>(null);
  const dotRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const [durations, setDurations] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    const computed: Record<string, string> = {};
    for (const exp of EXPERIENCES) {
      computed[exp.id] = calculateExperienceDuration(
        exp.startYear,
        exp.startMonth,
        exp.endYear,
        exp.endMonth
      ).formatted;
    }
    setDurations(computed);
  }, []);

  React.useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      line.style.transform = "scaleY(1)";
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.8;
      const progress = Math.min(
        1,
        Math.max(0, (start - rect.top) / Math.max(1, rect.height))
      );
      line.style.transform = `scaleY(${progress.toFixed(4)})`;

      const beamY = rect.top + progress * rect.height;
      for (const dot of dotRefs.current) {
        if (!dot) continue;
        const dotRect = dot.getBoundingClientRect();
        const lit = dotRect.top <= beamY + 12;
        dot.style.transform = lit ? "scale(1.22)" : "scale(0.85)";
        dot.style.borderColor = lit
          ? "rgba(158, 255, 31, 0.9)"
          : "rgba(163, 230, 53, 0.25)";
        dot.style.boxShadow = lit
          ? "0 0 18px rgba(158, 255, 31, 0.65)"
          : "none";
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="experience" className="relative py-14 sm:py-24 lg:py-28">
      <SectionDivider className="mx-auto mb-12 sm:mb-16 lg:mb-20 max-w-6xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            chapter="03"
            eyebrow="Experience & Education"
            title="Career journey & academic background"
            highlightWords={["Career", "journey"]}
            description="Employment duration is computed dynamically from May 2023 up to the current date."
          />

          <ScrollParallax
            speed={0.04}
            rotateRange={[-1.5, 1.5]}
            className="block"
          >
            <Reveal variant="zoom-blur" delay={160} duration={700}>
            <div className="group mb-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-zinc-950/75 p-3 pr-5 backdrop-blur-md lg:mb-12">
              <div className="relative flex h-16 w-14 shrink-0 items-end justify-center overflow-hidden rounded-xl border border-lime-400/20 bg-[radial-gradient(circle_at_50%_40%,rgba(163,230,53,0.18),rgba(5,7,6,0.95)_80%)]">
                <Image
                  src={PROFILE.experienceCutoutUrl}
                  alt={PROFILE.name}
                  width={405}
                  height={1294}
                  loading="eager"
                  className="h-[115%] w-auto object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="m-0 font-mono text-[10px] tracking-wider text-lime-300 uppercase">
                  Rowthtech • Chandigarh
                </p>
                <p className="m-0 mt-0.5 font-display text-sm font-bold text-white">
                  {PROFILE.name}
                </p>
                <p className="m-0 text-xs text-zinc-400">
                  React &amp; Next.js Developer
                </p>
              </div>
            </div>
            </Reveal>
          </ScrollParallax>
        </div>

        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-[2px] rounded-full bg-white/[0.08] sm:left-[15px]"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-[2px] origin-top scale-y-0 rounded-full bg-gradient-to-b from-lime-400 via-green-400 to-emerald-400 shadow-[0_0_12px_rgba(163,230,53,0.5)] sm:left-[15px]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal
                key={exp.id}
                variant="skew-up"
                delay={idx * 100}
                duration={720}
              >
                <div className="relative">
                  <span
                    ref={(node) => {
                      dotRefs.current[idx] = node;
                    }}
                    aria-hidden="true"
                    className="absolute top-6 -left-[23px] flex h-4 w-4 items-center justify-center rounded-full border border-lime-400/50 bg-[#050706] transition-[transform,border-color,box-shadow] duration-300 sm:-left-[33px]"
                  >
                    <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_10px_rgba(163,230,53,0.95)]" />
                  </span>

                  <SpotlightCard className="p-5 sm:p-7">
                    <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center">
                      <div>
                        <div className="flex items-center gap-2 text-lime-300">
                          <Briefcase className="h-4 w-4" />
                          <span className="text-xs font-medium tracking-wide uppercase">
                            {exp.company}
                          </span>
                        </div>
                        <h3 className="m-0 mt-1.5 font-display text-lg font-bold text-white sm:text-xl">
                          {exp.role}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono">
                          <Calendar className="h-3.5 w-3.5 text-lime-400" />
                          {exp.periodLabel}
                        </span>
                        {durations[exp.id] && (
                          <span className="inline-flex items-center rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 font-mono text-lime-300">
                            {durations[exp.id]}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                          <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {exp.trainingNote && (
                      <p className="m-0 mt-3 font-mono text-xs text-lime-300">
                        {exp.trainingNote}
                      </p>
                    )}

                    <p className="m-0 mt-3 text-sm leading-relaxed text-zinc-300">
                      {exp.summary}
                    </p>

                    <ul className="m-0 mt-4 list-none space-y-2 p-0">
                      {exp.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-400/80" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}

            <Reveal variant="zoom-blur" delay={140} duration={750}>
              <div className="relative">
                <span
                  ref={(node) => {
                    dotRefs.current[EXPERIENCES.length] = node;
                  }}
                  aria-hidden="true"
                  className="absolute top-6 -left-[23px] flex h-4 w-4 items-center justify-center rounded-full border border-emerald-400/50 bg-[#050706] transition-[transform,border-color,box-shadow] duration-300 sm:-left-[33px]"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </span>

                <SpotlightCard className="p-5 sm:p-7">
                  <div className="mb-5 flex items-center gap-2 text-emerald-300">
                    <GraduationCap className="h-4 w-4" />
                    <span className="text-xs font-medium tracking-wide uppercase">
                      Education
                    </span>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.id}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                      >
                        <p className="m-0 font-mono text-[11px] text-lime-300">
                          {edu.duration}
                        </p>
                        <h4 className="m-0 mt-1.5 font-display text-sm font-bold text-white">
                          {edu.degree}
                        </h4>
                        <p className="m-0 mt-1 text-xs font-medium text-zinc-300">
                          {edu.institution}
                        </p>
                        <p className="m-0 mt-0.5 text-xs text-zinc-500">
                          {edu.location}
                        </p>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceTimeline;
