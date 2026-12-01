"use client";

import * as React from "react";
import {
  ArrowRight,
  ArrowDown,
  Linkedin,
  Instagram,
  Facebook,
  MapPin,
} from "lucide-react";
import {
  PROFILE,
  calculateExperienceDuration,
} from "@/data/portfolio";
import ActionButton from "@/components/ui/ActionButton";
import IntroAnimation from "@/components/IntroAnimation";
import { cn } from "@/lib/utils";

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  LinkedIn: <Linkedin className="h-4 w-4" />,
  Instagram: <Instagram className="h-4 w-4" />,
  Facebook: <Facebook className="h-4 w-4" />,
};

const HERO_CORE_TECH = [
  "React.js",
  "Next.js",
  "Redux",
  "Node.js",
  "Socket.io",
  "Stripe",
];

const HERO_SESSION_KEY = "p7p_hero_sequence_played_v3";

const LINE1_TEXT = "REACT / NEXT.JS";
const LINE2_TEXT = "DEVELOPER";

function BlinkingCursor() {
  return (
    <span
      aria-hidden="true"
      className="ml-0.5 inline-block h-[0.9em] w-[2.5px] translate-y-[0.08em] animate-pulse bg-lime-400 align-baseline shadow-[0_0_8px_rgba(163,230,53,0.9)]"
    />
  );
}

/** Renders "REACT / NEXT.JS" with exact original coloring while revealing characters smoothly. */
function renderTypedHeadline1(count: number) {
  const s = LINE1_TEXT.slice(0, count);
  const reactPart = s.slice(0, 5);
  const slashPart = s.slice(5, 8);
  const nextPart = s.slice(8);

  return (
    <>
      {reactPart && (
        <span className="bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-400 bg-clip-text text-transparent">
          {reactPart}
        </span>
      )}
      {slashPart && <span className="text-white">{slashPart}</span>}
      {nextPart && (
        <span className="bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-400 bg-clip-text text-transparent">
          {nextPart}
        </span>
      )}
    </>
  );
}

export function Hero() {
  const [experienceText, setExperienceText] = React.useState<string>("");
  const [skipIntro, setSkipIntro] = React.useState(false);

  // Sequential step index:
  // -1: waiting for portrait reveal
  //  0: badge visible
  //  1: typing "REACT / NEXT.JS"
  //  2: typing "DEVELOPER"
  //  3: typing "Pankaj Singh"
  //  4: typing tagline description
  //  5: revealing tech badges
  //  6: revealing View Projects button
  //  7: revealing Contact Me button
  //  8: revealing socials + location + background typography
  const [step, setStep] = React.useState<number>(-1);

  const [len1, setLen1] = React.useState(0);
  const [len2, setLen2] = React.useState(0);
  const [lenName, setLenName] = React.useState(0);
  const [lenTagline, setLenTagline] = React.useState(0);
  const [visibleTechCount, setVisibleTechCount] = React.useState(0);

  const startedRef = React.useRef(false);
  const heroInnerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const inner = heroInnerRef.current;
    if (!inner || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        if (y <= 12) {
          inner.style.transform = "translate3d(0, 0, 0) scale(1)";
          inner.style.opacity = "1";
          return;
        }
        const vh = window.innerHeight || 800;
        const t = Math.min(1, Math.max(0, y / (vh * 0.9)));
        const ty = t * -28;
        const sc = 1 - t * 0.035;
        const op = 1 - t * 0.45;
        inner.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
        inner.style.opacity = op.toFixed(3);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  React.useEffect(() => {
    const { formatted } = calculateExperienceDuration(
      PROFILE.careerStartYear,
      PROFILE.careerStartMonth
    );
    setExperienceText(formatted);

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let alreadyPlayed = false;
    try {
      alreadyPlayed = window.sessionStorage.getItem(HERO_SESSION_KEY) === "1";
    } catch {
      alreadyPlayed = false;
    }

    if (reduced || alreadyPlayed) {
      setSkipIntro(true);
      setLen1(LINE1_TEXT.length);
      setLen2(LINE2_TEXT.length);
      setLenName(PROFILE.name.length);
      setLenTagline(PROFILE.tagline.length);
      setVisibleTechCount(HERO_CORE_TECH.length);
      setStep(8);
    }
  }, []);

  const handlePortraitRevealed = React.useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    setStep((prev) => (prev >= 8 ? prev : 0));
  }, []);

  // Failsafe: never stay blank if intro callback is delayed
  React.useEffect(() => {
    if (skipIntro) return;
    const t = window.setTimeout(() => {
      handlePortraitRevealed();
    }, 520);
    return () => window.clearTimeout(t);
  }, [skipIntro, handlePortraitRevealed]);

  // Step 0 -> Step 1: Badge appears briefly, then typing begins
  React.useEffect(() => {
    if (skipIntro || step !== 0) return;
    const t = window.setTimeout(() => setStep(1), 160);
    return () => window.clearTimeout(t);
  }, [step, skipIntro]);

  // Step 1: Type "REACT / NEXT.JS"
  React.useEffect(() => {
    if (skipIntro || step !== 1) return;
    if (len1 >= LINE1_TEXT.length) {
      const t = window.setTimeout(() => setStep(2), 90);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setLen1((c) => c + 1), 24);
    return () => window.clearTimeout(t);
  }, [step, len1, skipIntro]);

  // Step 2: Type "DEVELOPER"
  React.useEffect(() => {
    if (skipIntro || step !== 2) return;
    if (len2 >= LINE2_TEXT.length) {
      const t = window.setTimeout(() => setStep(3), 90);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setLen2((c) => c + 1), 26);
    return () => window.clearTimeout(t);
  }, [step, len2, skipIntro]);

  // Step 3: Type "Pankaj Singh"
  React.useEffect(() => {
    if (skipIntro || step !== 3) return;
    if (lenName >= PROFILE.name.length) {
      const t = window.setTimeout(() => setStep(4), 90);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setLenName((c) => c + 1), 24);
    return () => window.clearTimeout(t);
  }, [step, lenName, skipIntro]);

  // Step 4: Type Description (2 chars per tick for crisp natural speed)
  React.useEffect(() => {
    if (skipIntro || step !== 4) return;
    if (lenTagline >= PROFILE.tagline.length) {
      const t = window.setTimeout(() => setStep(5), 110);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(
      () => setLenTagline((c) => Math.min(PROFILE.tagline.length, c + 2)),
      16
    );
    return () => window.clearTimeout(t);
  }, [step, lenTagline, skipIntro]);

  // Step 5: Stagger tech badges one by one
  React.useEffect(() => {
    if (skipIntro || step !== 5) return;
    if (visibleTechCount >= HERO_CORE_TECH.length) {
      const t = window.setTimeout(() => setStep(6), 110);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(
      () => setVisibleTechCount((c) => c + 1),
      65
    );
    return () => window.clearTimeout(t);
  }, [step, visibleTechCount, skipIntro]);

  // Step 6 -> 7 -> 8: Buttons, Socials, and Background "PANKAJ PUNDIR" reveal
  React.useEffect(() => {
    if (skipIntro) return;
    if (step === 6) {
      const t = window.setTimeout(() => setStep(7), 140);
      return () => window.clearTimeout(t);
    }
    if (step === 7) {
      const t = window.setTimeout(() => {
        setStep(8);
        try {
          window.sessionStorage.setItem(HERO_SESSION_KEY, "1");
        } catch {
          // Ignore storage errors
        }
      }, 170);
      return () => window.clearTimeout(t);
    }
  }, [step, skipIntro]);

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-20"
    >
      <div
        ref={heroInnerRef}
        className="mx-auto w-full max-w-6xl px-4 will-change-transform sm:px-6"
      >
        <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column (Layout, typography, colors, spacing unchanged) */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* 1. Status / Experience Badge */}
            <div
              className={cn(
                "transition-all duration-500 ease-out",
                step >= 0
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              )}
            >
              <div className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-lime-400/20 bg-lime-400/[0.06] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.95)]" />
                <span>{PROFILE.companyTitle}</span>
                {experienceText && (
                  <>
                    <span className="text-zinc-600">•</span>
                    <span className="font-mono text-lime-300">
                      {experienceText}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* 2 & 3. Main Headline ("REACT / NEXT.JS" -> "DEVELOPER") with zero layout shift */}
            <h1 className="font-display text-[32px] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl sm:leading-tight lg:text-[62px] lg:leading-[1.06]">
              <span className="relative block">
                <span className="invisible select-none" aria-hidden="true">
                  {LINE1_TEXT}
                </span>
                <span className="absolute inset-0">
                  {renderTypedHeadline1(len1)}
                  {step === 1 && <BlinkingCursor />}
                </span>
              </span>
              <span className="relative block">
                <span className="invisible select-none" aria-hidden="true">
                  {LINE2_TEXT}
                </span>
                <span className="absolute inset-0 text-white">
                  {LINE2_TEXT.slice(0, len2)}
                  {step === 2 && <BlinkingCursor />}
                </span>
              </span>
            </h1>

            {/* 4. Name */}
            <p className="relative mt-3 font-display text-lg font-semibold tracking-tight text-zinc-200 sm:text-xl">
              <span className="invisible block select-none" aria-hidden="true">
                {PROFILE.name}
              </span>
              <span className="absolute inset-0 block">
                {PROFILE.name.slice(0, lenName)}
                {step === 3 && <BlinkingCursor />}
              </span>
            </p>

            {/* 5. Description */}
            <p className="relative mt-3 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              <span className="invisible block select-none" aria-hidden="true">
                {PROFILE.tagline}
              </span>
              <span className="absolute inset-0 block">
                {PROFILE.tagline.slice(0, lenTagline)}
                {step === 4 && <BlinkingCursor />}
              </span>
            </p>

            {/* 6. Technology Badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              {HERO_CORE_TECH.map((tech, idx) => (
                <span
                  key={tech}
                  className={cn(
                    "rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300 backdrop-blur-sm transition-all duration-300 ease-out",
                    idx < visibleTechCount
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-2 scale-95 opacity-0"
                  )}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* 7 & 8. CTAs ("View Projects" then "Contact Me") */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <div
                className={cn(
                  "transition-all duration-500 ease-out",
                  step >= 6
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-3 scale-95 opacity-0"
                )}
              >
                <ActionButton
                  href="#projects"
                  onClick={(e) => scrollTo(e, "projects")}
                  variant="primary"
                  size="lg"
                  className="w-full px-4 text-xs sm:w-auto sm:px-6 sm:text-[15px]"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </ActionButton>
              </div>
              <div
                className={cn(
                  "transition-all duration-500 ease-out",
                  step >= 7
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-3 scale-95 opacity-0"
                )}
              >
                <ActionButton
                  href="#contact"
                  onClick={(e) => scrollTo(e, "contact")}
                  variant="secondary"
                  size="lg"
                  className="w-full px-4 text-xs sm:w-auto sm:px-6 sm:text-[15px]"
                >
                  Contact Me
                </ActionButton>
              </div>
            </div>

            {/* 9. Socials & Location */}
            <div
              className={cn(
                "mt-9 flex flex-wrap items-center gap-4 transition-all duration-500 ease-out",
                step >= 8
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              )}
            >
              <div className="flex items-center gap-2">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime-400/50 hover:bg-lime-400/10 hover:text-lime-300"
                  >
                    {SOCIAL_ICONS[social.name]}
                  </a>
                ))}
              </div>
              <span className="h-4 w-px bg-white/10" />
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-lime-400" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          {/* Right Column: Image first -> Background PANKAJ / PUNDIR after left content + Interactive Hover */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <IntroAnimation
              skipIntro={skipIntro}
              showBackdropText={step >= 8}
              onPortraitRevealed={handlePortraitRevealed}
            />
          </div>
        </div>

        {/* Scroll Cue */}
        <div
          className={cn(
            "mt-10 flex justify-center transition-opacity duration-700 lg:mt-16",
            step >= 8 ? "opacity-100" : "opacity-0"
          )}
        >
          <a
            href="#about"
            onClick={(e) => scrollTo(e, "about")}
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium tracking-widest text-zinc-500 uppercase transition-colors hover:text-lime-300 no-underline"
          >
            <span>Scroll to explore</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-transform duration-300 group-hover:translate-y-1 group-hover:border-lime-400/40">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
