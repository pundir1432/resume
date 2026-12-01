"use client";

import * as React from "react";
import { ArrowRight, RotateCcw, Sparkles, Zap } from "lucide-react";
import SpotlightCard from "@/components/motion/SpotlightCard";
import ActionButton from "@/components/ui/ActionButton";
import { cn } from "@/lib/utils";

const SCORE_STORAGE_KEY = "p7p_team_score_v1";
const MILESTONE_TARGET = 10;
const NODE_LABELS = ["UI", "API", "RT", "UX", "NEXT", "SHIP"];

interface BurstItem {
  id: number;
  xPct: number;
  yPct: number;
  delta: number;
  particles: { dx: number; dy: number }[];
}

export function TeamScoreGame() {
  const [score, setScore] = React.useState(0);
  const [displayScore, setDisplayScore] = React.useState(0);
  const [streak, setStreak] = React.useState(0);
  const [nodePos, setNodePos] = React.useState({ x: 50, y: 50 });
  const [nodeIdx, setNodeIdx] = React.useState(0);
  const [pulsing, setPulsing] = React.useState(false);
  const [eqActive, setEqActive] = React.useState(false);
  const [bursts, setBursts] = React.useState<BurstItem[]>([]);
  const [cursorGlow, setCursorGlow] = React.useState<{
    x: number;
    y: number;
    active: boolean;
  }>({ x: 50, y: 50, active: false });

  const arenaRef = React.useRef<HTMLDivElement>(null);
  const lastHitAtRef = React.useRef<number>(0);
  const burstIdRef = React.useRef<number>(0);
  const eqTimerRef = React.useRef<number>(0);
  const pulseTimerRef = React.useRef<number>(0);

  // Hydrate locally stored score on mount (no server/database calls)
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = Number(window.localStorage.getItem(SCORE_STORAGE_KEY) || 0);
      if (Number.isFinite(saved) && saved > 0) {
        const clean = Math.floor(saved);
        setScore(clean);
        setDisplayScore(clean);
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  // Smooth score count animation
  React.useEffect(() => {
    if (displayScore === score) return;
    const stepDelay = Math.abs(score - displayScore) > 4 ? 28 : 48;
    const timer = window.setTimeout(() => {
      setDisplayScore((prev) => (prev < score ? prev + 1 : prev - 1));
    }, stepDelay);
    return () => window.clearTimeout(timer);
  }, [score, displayScore]);

  React.useEffect(() => {
    return () => {
      if (eqTimerRef.current) window.clearTimeout(eqTimerRef.current);
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
    };
  }, []);

  const persistScore = (nextScore: number) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(SCORE_STORAGE_KEY, String(nextScore));
    } catch {
      // Ignore storage failures
    }
  };

  const handleScoreHit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const now = Date.now();
    const withinCombo = now - lastHitAtRef.current < 1600;
    lastHitAtRef.current = now;

    const nextStreak = withinCombo ? streak + 1 : 1;
    const points = nextStreak >= 4 ? 2 : 1;
    const nextScore = score + points;

    setStreak(nextStreak);
    setScore(nextScore);
    persistScore(nextScore);
    setNodeIdx((prev) => (prev + 1) % NODE_LABELS.length);

    // Visual sound-bar equalizer & counter micro-pulse
    setPulsing(true);
    setEqActive(true);
    if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
    if (eqTimerRef.current) window.clearTimeout(eqTimerRef.current);
    pulseTimerRef.current = window.setTimeout(() => setPulsing(false), 220);
    eqTimerRef.current = window.setTimeout(() => setEqActive(false), 380);

    // Particle + sonar burst at clicked node position
    const id = ++burstIdRef.current;
    const particles = [
      { dx: -26, dy: -22 },
      { dx: 28, dy: -18 },
      { dx: -22, dy: 24 },
      { dx: 24, dy: 22 },
      { dx: 0, dy: -32 },
    ];

    setBursts((prev) => [
      ...prev.slice(-4),
      { id, xPct: nodePos.x, yPct: nodePos.y, delta: points, particles },
    ]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 650);

    // Reposition target node inside safe touch bounds (18%..82% X, 26%..74% Y)
    let nextX = 18 + Math.random() * 64;
    let nextY = 26 + Math.random() * 48;
    if (Math.hypot(nextX - nodePos.x, nextY - nodePos.y) < 20) {
      nextX = nodePos.x > 50 ? 24 + Math.random() * 20 : 56 + Math.random() * 20;
      nextY = nodePos.y > 50 ? 28 + Math.random() * 14 : 58 + Math.random() * 14;
    }
    setNodePos({ x: Number(nextX.toFixed(1)), y: Number(nextY.toFixed(1)) });
  };

  const handleReset = () => {
    setScore(0);
    setDisplayScore(0);
    setStreak(0);
    setNodePos({ x: 50, y: 50 });
    persistScore(0);
  };

  const handleArenaPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    setCursorGlow({ x, y, active: true });
  };

  const scrollToForm = () => {
    const input = document.getElementById("contact-name");
    input?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => input?.focus(), 420);
  };

  const progressPct = Math.min(100, Math.round((score / MILESTONE_TARGET) * 100));
  const milestoneReached = score >= MILESTONE_TARGET;

  return (
    <SpotlightCard
      spotlightColor="rgba(158, 255, 31, 0.16)"
      className="mt-6 overflow-hidden border-lime-400/20 bg-zinc-950/90 p-5 sm:p-7"
    >
      <div className="grid items-center gap-6 lg:grid-cols-12">
        {/* Left: Status, Animated Counter & Energy Progress */}
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-400/25 bg-lime-400/10 px-2.5 py-1 font-mono text-[10px] tracking-wider text-lime-300 uppercase">
              <Sparkles className="h-3 w-3" />
              Team Score
            </span>

            {/* Visual sound-style equalizer feedback (no audio autoplay) */}
            <div className="flex items-center gap-2">
              <div
                aria-hidden="true"
                className="flex h-4 items-end gap-[2.5px] px-1"
              >
                {[0.45, 0.9, 0.65, 1].map((mult, idx) => (
                  <span
                    key={idx}
                    className={cn(
                      "w-[2.5px] rounded-full bg-lime-400 transition-all duration-200",
                      eqActive ? "opacity-100" : "opacity-35"
                    )}
                    style={{
                      height: eqActive
                        ? `${Math.round(6 + mult * 10)}px`
                        : `${Math.round(3 + mult * 3)}px`,
                      transitionDelay: `${idx * 25}ms`,
                    }}
                  />
                ))}
              </div>

              {score > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset team score"
                  title="Reset score"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-lime-400/40 hover:text-lime-300 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span
              className={cn(
                "font-display text-4xl font-extrabold tracking-tight text-white transition-transform duration-200 sm:text-5xl",
                pulsing && "scale-110 text-lime-300"
              )}
            >
              {String(displayScore).padStart(2, "0")}
            </span>
            <span className="font-mono text-xs text-zinc-400">
              / {MILESTONE_TARGET} sync
            </span>
            {streak >= 2 && (
              <span className="inline-flex items-center gap-1 rounded-full border border-lime-400/30 bg-lime-400/15 px-2 py-0.5 font-mono text-[10px] text-lime-300">
                <Zap className="h-2.5 w-2.5" />
                {streak}x
              </span>
            )}
          </div>

          <p className="m-0 mt-2 text-sm text-zinc-300">
            Your move. Let&apos;s build something great.
          </p>

          {/* Energy Progress Bar */}
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span>TEAM ENERGY</span>
              <span className="text-lime-300">{progressPct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full border border-white/[0.08] bg-white/[0.04]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-lime-400 via-emerald-400 to-lime-300 shadow-[0_0_14px_rgba(158,255,31,0.75)] transition-all duration-300 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Milestone CTA */}
          {milestoneReached ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-lime-400/30 bg-lime-400/[0.08] px-3.5 py-2.5">
              <span className="text-xs font-medium text-lime-200">
                Ready to build?
              </span>
              <ActionButton
                onClick={scrollToForm}
                variant="primary"
                size="sm"
                magnetic={false}
              >
                Start a Conversation
                <ArrowRight className="h-3.5 w-3.5" />
              </ActionButton>
            </div>
          ) : (
            <p className="m-0 mt-3 font-mono text-[11px] text-zinc-500">
              Tap the glowing node ({MILESTONE_TARGET - score} left to unlock CTA)
            </p>
          )}
        </div>

        {/* Right: Touch-Friendly Interactive Neon Arena */}
        <div className="lg:col-span-7">
          <div
            ref={arenaRef}
            onPointerMove={handleArenaPointerMove}
            onPointerLeave={() =>
              setCursorGlow((prev) => ({ ...prev, active: false }))
            }
            className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050807] select-none sm:h-48"
          >
            {/* Subtle dark architectural grid inside arena */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(163,230,53,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(163,230,53,0.08) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />

            {/* Cursor-following radial glow on desktop */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 transition-opacity duration-300",
                cursorGlow.active ? "opacity-100" : "opacity-0"
              )}
              style={{
                background: `radial-gradient(190px circle at ${cursorGlow.x.toFixed(1)}% ${cursorGlow.y.toFixed(1)}%, rgba(158, 255, 31, 0.14), transparent 70%)`,
              }}
            />

            {/* Active scoring burst rings, particles & +1 labels */}
            {bursts.map((burst) => (
              <React.Fragment key={burst.id}>
                <span
                  aria-hidden="true"
                  className="team-ring-burst pointer-events-none absolute h-12 w-12 rounded-full border border-lime-400/80"
                  style={{ left: `${burst.xPct}%`, top: `${burst.yPct}%` }}
                />
                {burst.particles.map((pt, pIdx) => (
                  <span
                    key={pIdx}
                    aria-hidden="true"
                    className="team-particle-fly pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-lime-300 shadow-[0_0_8px_rgba(158,255,31,0.9)]"
                    style={
                      {
                        left: `${burst.xPct}%`,
                        top: `${burst.yPct}%`,
                        "--dx": `${pt.dx}px`,
                        "--dy": `${pt.dy}px`,
                      } as React.CSSProperties
                    }
                  />
                ))}
                <span
                  aria-hidden="true"
                  className="team-float-up pointer-events-none absolute font-mono text-xs font-bold text-lime-300 drop-shadow-[0_0_8px_rgba(158,255,31,0.85)]"
                  style={{ left: `${burst.xPct}%`, top: `${burst.yPct}%` }}
                >
                  +{burst.delta}
                </span>
              </React.Fragment>
            ))}

            {/* Interactive Glowing Node */}
            <button
              type="button"
              onClick={handleScoreHit}
              aria-label="Increase team score"
              className="group absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 touch-manipulation items-center justify-center rounded-full border border-lime-300/70 bg-lime-400/20 font-mono text-xs font-bold tracking-wider text-lime-200 shadow-[0_0_28px_-2px_rgba(158,255,31,0.75)] backdrop-blur-md transition-[left,top,transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:bg-lime-400/30 active:scale-90 cursor-pointer"
              style={{
                left: `${nodePos.x}%`,
                top: `${nodePos.y}%`,
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-lime-400/40 [animation-duration:2.2s]"
              />
              <span className="relative z-10">{NODE_LABELS[nodeIdx]}</span>
            </button>

            <span className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
              Interactive Node • Tap / Click
            </span>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default TeamScoreGame;
