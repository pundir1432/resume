"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface GlassShard {
  id: number;
  // Initial position (%) around the portrait stage
  top: string;
  left: string;
  width: number;
  height: number;
  // SVG polygon points in 0..100 viewBox for crisp refracting bevel edge
  points: string;
  // Outward dispersion vector (px) & rotation
  dx: number;
  dy: number;
  rotStart: number;
  rotEnd: number;
  delay: number;
  blurPx: number;
  opacity: number;
}

const GLASS_SHARDS: GlassShard[] = [
  {
    id: 1,
    top: "6%",
    left: "18%",
    width: 128,
    height: 112,
    points: "8,18 78,4 96,52 44,94 4,62",
    dx: -190,
    dy: -140,
    rotStart: -8,
    rotEnd: -34,
    delay: 80,
    blurPx: 8,
    opacity: 0.92,
  },
  {
    id: 2,
    top: "4%",
    left: "48%",
    width: 142,
    height: 104,
    points: "14,8 92,16 84,82 28,96 4,46",
    dx: 130,
    dy: -175,
    rotStart: 6,
    rotEnd: 32,
    delay: 120,
    blurPx: 6,
    opacity: 0.95,
  },
  {
    id: 3,
    top: "22%",
    left: "8%",
    width: 118,
    height: 132,
    points: "18,6 88,24 94,76 32,96 6,52",
    dx: -230,
    dy: -40,
    rotStart: -14,
    rotEnd: -44,
    delay: 140,
    blurPx: 10,
    opacity: 0.88,
  },
  {
    id: 4,
    top: "18%",
    left: "32%",
    width: 156,
    height: 146,
    points: "12,14 82,6 96,62 56,96 8,72",
    dx: -35,
    dy: -190,
    rotStart: 4,
    rotEnd: -18,
    delay: 60,
    blurPx: 7,
    opacity: 0.96,
  },
  {
    id: 5,
    top: "20%",
    left: "60%",
    width: 136,
    height: 126,
    points: "6,22 76,6 96,48 64,94 12,78",
    dx: 225,
    dy: -95,
    rotStart: 12,
    rotEnd: 42,
    delay: 110,
    blurPx: 9,
    opacity: 0.9,
  },
  {
    id: 6,
    top: "42%",
    left: "14%",
    width: 134,
    height: 128,
    points: "10,10 86,18 92,74 36,96 4,58",
    dx: -215,
    dy: 65,
    rotStart: -6,
    rotEnd: -36,
    delay: 160,
    blurPx: 8,
    opacity: 0.9,
  },
  {
    id: 7,
    top: "38%",
    left: "40%",
    width: 152,
    height: 148,
    points: "20,4 94,20 82,88 18,92 4,42",
    dx: 45,
    dy: 175,
    rotStart: -4,
    rotEnd: 24,
    delay: 90,
    blurPx: 6,
    opacity: 0.96,
  },
  {
    id: 8,
    top: "40%",
    left: "64%",
    width: 124,
    height: 134,
    points: "8,16 84,8 96,64 42,96 6,70",
    dx: 235,
    dy: 45,
    rotStart: 10,
    rotEnd: 38,
    delay: 150,
    blurPx: 11,
    opacity: 0.86,
  },
  {
    id: 9,
    top: "62%",
    left: "22%",
    width: 140,
    height: 118,
    points: "14,12 88,6 94,68 48,96 6,64",
    dx: -165,
    dy: 170,
    rotStart: 8,
    rotEnd: -28,
    delay: 130,
    blurPx: 9,
    opacity: 0.88,
  },
  {
    id: 10,
    top: "60%",
    left: "52%",
    width: 146,
    height: 122,
    points: "6,18 82,8 96,56 54,94 12,80",
    dx: 175,
    dy: 165,
    rotStart: -10,
    rotEnd: 29,
    delay: 170,
    blurPx: 8,
    opacity: 0.9,
  },
  {
    id: 11,
    top: "30%",
    left: "24%",
    width: 82,
    height: 76,
    points: "12,8 90,14 78,88 14,76",
    dx: -145,
    dy: -115,
    rotStart: 18,
    rotEnd: 52,
    delay: 190,
    blurPx: 5,
    opacity: 0.84,
  },
  {
    id: 12,
    top: "52%",
    left: "34%",
    width: 92,
    height: 84,
    points: "18,6 94,28 72,92 8,66",
    dx: -85,
    dy: 195,
    rotStart: -16,
    rotEnd: -48,
    delay: 180,
    blurPx: 6,
    opacity: 0.86,
  },
];

const SESSION_KEY = "p7p_hero_intro_played_v1";

export interface GlassPortraitRevealProps {
  src: string;
  alt: string;
}

export function GlassPortraitReveal({ src, alt }: GlassPortraitRevealProps) {
  // Phases: 'init' (pre-hydration) -> 'shards' (glass assembled) -> 'parting' (dispersing & revealing) -> 'done'
  const [phase, setPhase] = React.useState<"init" | "shards" | "parting" | "done">("init");
  const stageRef = React.useRef<HTMLDivElement>(null);
  const portraitWrapRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let alreadyPlayed = false;
    try {
      alreadyPlayed = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadyPlayed = false;
    }

    if (reduced || alreadyPlayed) {
      setPhase("done");
      return;
    }

    setPhase("shards");

    const tPart = window.setTimeout(() => {
      setPhase("parting");
    }, 320);

    const tDone = window.setTimeout(() => {
      setPhase("done");
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }
    }, 2050);

    return () => {
      window.clearTimeout(tPart);
      window.clearTimeout(tDone);
    };
  }, []);

  // Subtle interactive pointer depth parallax ONLY after the intro settles
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== "done" || e.pointerType === "touch") return;
    const stage = stageRef.current;
    const portrait = portraitWrapRef.current;
    if (!stage || !portrait) return;
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    portrait.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const portrait = portraitWrapRef.current;
    if (portrait) {
      portrait.style.transform = "translate3d(0, 0, 0)";
    }
  };

  const portraitVisible = phase === "parting" || phase === "done";
  const shardsActive = phase === "shards" || phase === "parting";
  const shardsDispersing = phase === "parting";

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex h-[390px] w-full max-w-[440px] items-end justify-center overflow-visible sm:h-[460px] lg:h-[500px]"
    >
      {/* Subtle studio rim light behind cutout */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px] transition-all duration-[1300ms] ease-out sm:h-[380px] sm:w-[380px]",
          portraitVisible
            ? "scale-100 opacity-55"
            : "scale-75 opacity-0"
        )}
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(99,102,241,0.28) 50%, transparent 78%)",
        }}
      />

      {/* Crisp geometric halo ring behind silhouette */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-[46%] left-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-400/15 transition-all duration-[1400ms] ease-out sm:h-[330px] sm:w-[330px]",
          portraitVisible
            ? "scale-100 opacity-100"
            : "scale-90 opacity-0"
        )}
      />

      {/* Real Transparent Portrait Cutout */}
      <div
        ref={portraitWrapRef}
        className={cn(
          "relative z-10 flex h-full w-full items-end justify-center transition-all duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
          portraitVisible
            ? "scale-100 opacity-100 blur-0"
            : "scale-[0.93] opacity-0 blur-[10px]"
        )}
        style={{
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 78%, rgba(0,0,0,0.45) 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 78%, rgba(0,0,0,0.45) 90%, transparent 100%)",
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={565}
          height={683}
          priority
          className="h-[92%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_18px_45px_rgba(14,165,233,0.22)] select-none"
        />
      </div>

      {/* One-Time Shattered / Floating Glass Overlay (Unmounts cleanly after intro) */}
      {shardsActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-visible"
        >
          {GLASS_SHARDS.map((shard) => {
            const tx = shardsDispersing ? shard.dx : 0;
            const ty = shardsDispersing ? shard.dy : 0;
            const rot = shardsDispersing ? shard.rotEnd : shard.rotStart;
            const scale = shardsDispersing ? 0.72 : 1;
            const op = shardsDispersing ? 0 : shard.opacity;

            return (
              <div
                key={shard.id}
                style={{
                  position: "absolute",
                  top: shard.top,
                  left: shard.left,
                  width: shard.width,
                  height: shard.height,
                  opacity: op,
                  transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale})`,
                  filter: shardsDispersing
                    ? `blur(${shard.blurPx}px)`
                    : "blur(0px)",
                  transitionProperty: "transform, opacity, filter",
                  transitionDuration: "1350ms",
                  transitionDelay: `${shard.delay}ms`,
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "transform, opacity, filter",
                }}
              >
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="h-full w-full overflow-visible drop-shadow-[0_10px_28px_rgba(0,0,0,0.55)]"
                >
                  <defs>
                    <linearGradient
                      id={`glass-fill-${shard.id}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="rgba(255,255,255,0.24)" />
                      <stop offset="45%" stopColor="rgba(186,230,253,0.09)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
                    </linearGradient>
                    <linearGradient
                      id={`glass-edge-${shard.id}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="rgba(255,255,255,0.65)" />
                      <stop offset="50%" stopColor="rgba(125,211,252,0.35)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0.12)" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points={shard.points}
                    fill={`url(#glass-fill-${shard.id})`}
                    stroke={`url(#glass-edge-${shard.id})`}
                    strokeWidth="1.2"
                  />
                  {/* Subtle inner specular reflection streak */}
                  <line
                    x1="18"
                    y1="22"
                    x2="68"
                    y2="68"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="0.9"
                  />
                </svg>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default GlassPortraitReveal;
