"use client";

import * as React from "react";
import Image from "next/image";
import { Download, Check, Briefcase, Cpu, GraduationCap } from "lucide-react";
import {
  PROFILE,
  SKILLS,
  calculateExperienceDuration,
} from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDivider from "@/components/ui/SectionDivider";
import Reveal from "@/components/motion/Reveal";
import MaskReveal from "@/components/motion/MaskReveal";
import ScrollParallax from "@/components/motion/ScrollParallax";
import TextReveal from "@/components/motion/TextReveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import ActionButton from "@/components/ui/ActionButton";

function AnimatedExperienceCounter({
  targetYears,
  targetMonths,
}: {
  targetYears: number;
  targetMonths: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [displayYears, setDisplayYears] = React.useState(0);
  const [displayMonths, setDisplayMonths] = React.useState(0);
  const hasCounted = React.useRef(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setDisplayYears(targetYears);
      setDisplayMonths(targetMonths);
      return;
    }

    const runCount = () => {
      if (hasCounted.current) return;
      hasCounted.current = true;
      const totalTarget = targetYears * 12 + targetMonths;
      const duration = 900;
      const start = performance.now();

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const currentTotal = Math.round(eased * totalTarget);
        setDisplayYears(Math.floor(currentTotal / 12));
        setDisplayMonths(currentTotal % 12);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          runCount();
          observer.unobserve(el);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [targetYears, targetMonths]);

  return (
    <div ref={ref} className="flex flex-wrap items-baseline gap-2.5">
      <span className="font-display text-3xl font-extrabold tracking-tight text-lime-300 sm:text-4xl">
        {displayYears} {displayYears === 1 ? "Year" : "Years"}
        {displayMonths > 0
          ? ` ${displayMonths} ${displayMonths === 1 ? "Month" : "Months"}`
          : ""}
      </span>
      <span className="font-mono text-xs text-zinc-400">
        (May 2023 – Present)
      </span>
    </div>
  );
}

export function About() {
  const [percent, setPercent] = React.useState(0);
  const [downloading, setDownloading] = React.useState(false);
  const [downloaded, setDownloaded] = React.useState(false);
  const [exp, setExp] = React.useState({ years: 0, months: 0 });
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    const calc = calculateExperienceDuration(
      PROFILE.careerStartYear,
      PROFILE.careerStartMonth
    );
    setExp({ years: calc.years, months: calc.months });

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const triggerDownload = () => {
    if (downloading) return;
    setDownloading(true);
    setDownloaded(false);
    let current = 0;

    intervalRef.current = setInterval(() => {
      current += 4;
      setPercent(Math.min(100, current));
      if (current >= 100) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;

        const link = document.createElement("a");
        link.href = PROFILE.cvUrl;
        link.download = "pankaj-singh-cv.jpeg";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setDownloaded(true);
        timeoutRef.current = setTimeout(() => {
          setDownloading(false);
          setPercent(0);
        }, 1200);
      }
    }, 24);
  };

  const featuredSkills = SKILLS.slice(0, 10);

  return (
    <section id="about" className="relative py-14 sm:py-24 lg:py-28">
      <SectionDivider className="mx-auto mb-12 sm:mb-16 lg:mb-20 max-w-6xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          chapter="02"
          eyebrow="About & Summary"
          title="Software & Web Developer at Rowthtech"
          highlightWords={["Rowthtech"]}
        />

        {/* Staggered word reveal for CV summary */}
        <div className="mb-12 max-w-3xl">
          <TextReveal
            as="p"
            text={PROFILE.summary}
            stagger={22}
            delay={120}
            className="text-base leading-relaxed font-normal text-zinc-300 sm:text-lg"
          />
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Transparent Cutout Portrait Card with MaskReveal + ScrollParallax */}
          <ScrollParallax
            speed={-0.04}
            scaleRange={[0.97, 1.02]}
            className="lg:col-span-5"
          >
            <MaskReveal direction="up" delay={80} duration={850} className="h-full">
              <SpotlightCard className="flex h-full flex-col justify-between overflow-hidden p-5 sm:p-6">
              <div className="group relative flex aspect-[4/4.3] w-full items-end justify-center overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(circle_at_50%_35%,rgba(163,230,53,0.14),rgba(8,11,9,0.96)_75%)]">
                {/* Floating dynamic glass experience badge */}
                {exp.years > 0 && (
                  <div className="pointer-events-none absolute top-3.5 left-3.5 z-20 rounded-xl border border-lime-400/30 bg-zinc-950/75 px-3 py-1.5 shadow-[0_8px_24px_-6px_rgba(158,255,31,0.25)] backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-0.5">
                    <p className="m-0 font-display text-sm font-extrabold leading-none text-lime-300">
                      {exp.years}+ Yrs
                    </p>
                    <p className="m-0 mt-0.5 font-mono text-[9px] tracking-wider text-zinc-400 uppercase">
                      Production
                    </p>
                  </div>
                )}
                <Image
                  src={PROFILE.aboutCutoutUrl}
                  alt={PROFILE.name}
                  width={565}
                  height={683}
                  loading="eager"
                  className="h-[94%] w-auto max-w-full object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, #000 0%, #000 76%, rgba(0,0,0,0.45) 90%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, #000 0%, #000 76%, rgba(0,0,0,0.45) 90%, transparent 100%)",
                  }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950 via-zinc-950/65 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                  <div>
                    <p className="m-0 font-display text-lg font-bold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="m-0 text-xs text-lime-300">
                      {PROFILE.companyTitle}
                    </p>
                  </div>
                  <span className="rounded-full border border-lime-400/25 bg-black/70 px-2.5 py-1 font-mono text-[11px] text-lime-200 backdrop-blur-md">
                    B.Sc. IT
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                <div>
                  <p className="m-0 text-xs font-medium text-zinc-300">
                    Curriculum Vitae
                  </p>
                  <p className="m-0 text-xs text-zinc-500">
                    Languages: {PROFILE.languages.join(", ")}
                  </p>
                </div>

                <ActionButton
                  onClick={triggerDownload}
                  variant="primary"
                  size="sm"
                  disabled={downloading}
                >
                  {downloading ? (
                    <span className="font-mono text-xs">{percent}%</span>
                  ) : downloaded ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-zinc-950" />
                      Downloaded
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" />
                      Download CV
                    </>
                  )}
                </ActionButton>
              </div>
            </SpotlightCard>
            </MaskReveal>
          </ScrollParallax>

          {/* Right Column: Counting Experience + Staggered Skills + Education */}
          <div className="grid gap-5 lg:col-span-7">
            <Reveal variant="flip-up" delay={120} duration={700}>
              <SpotlightCard tilt maxTilt={2} className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lime-400/25 bg-lime-400/10">
                    <Briefcase className="h-4 w-4 text-lime-300" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                      Dynamic Experience Counter
                    </span>
                    <div className="mt-1.5">
                      {exp.years > 0 || exp.months > 0 ? (
                        <AnimatedExperienceCounter
                          targetYears={exp.years}
                          targetMonths={exp.months}
                        />
                      ) : (
                        <span className="font-display text-2xl font-bold text-lime-300">
                          May 2023 – Present
                        </span>
                      )}
                    </div>
                    <p className="m-0 mt-2 text-sm leading-relaxed text-zinc-400">
                      React Developer at Rowthtech, Chandigarh (includes 8
                      months training). Duration updates automatically every
                      month from joining date.
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Staggered Skills Appearing One by One */}
            <Reveal variant="slide-right" delay={210} duration={700}>
              <SpotlightCard tilt maxTilt={2} className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lime-400/25 bg-lime-400/10">
                    <Cpu className="h-4 w-4 text-lime-300" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                      Core Technologies
                    </span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {featuredSkills.map((skill, idx) => (
                        <Reveal
                          key={skill.name}
                          variant="scale"
                          delay={260 + idx * 55}
                          duration={450}
                        >
                          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-lime-400/40 hover:text-lime-300">
                            {skill.name}
                          </span>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal variant="zoom-blur" delay={300} duration={700}>
              <SpotlightCard tilt maxTilt={2} className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lime-400/25 bg-lime-400/10">
                    <GraduationCap className="h-4 w-4 text-lime-300" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                      Academic Background
                    </span>
                    <h3 className="m-0 mt-1 font-display text-lg font-semibold text-white">
                      Vidya Jyoti Eduversity — B.Sc. IT
                    </h3>
                    <p className="m-0 mt-1.5 text-sm leading-relaxed text-zinc-400">
                      June 2023 – Pursuing (Chandigarh) • Prior schooling in
                      Tehri Garhwal, Uttarakhand.
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
