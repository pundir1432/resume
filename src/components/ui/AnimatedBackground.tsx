"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const PARTICLES = [
  { top: "12%", left: "10%", size: 3, dur: "animate-particle-8", delay: "0s" },
  { top: "22%", left: "80%", size: 4, dur: "animate-particle-12", delay: "-3s" },
  { top: "38%", left: "24%", size: 3, dur: "animate-particle-12", delay: "-6s" },
  { top: "52%", left: "88%", size: 4, dur: "animate-particle-8", delay: "-2s" },
  { top: "66%", left: "14%", size: 4, dur: "animate-particle-8", delay: "-5s" },
  { top: "78%", left: "68%", size: 3, dur: "animate-particle-12", delay: "-8s" },
  { top: "88%", left: "36%", size: 3, dur: "animate-particle-8", delay: "-1s" },
  { top: "30%", left: "52%", size: 3, dur: "animate-particle-12", delay: "-4s" },
];

const GLASS_FLOATERS = [
  {
    top: "14%",
    left: "6%",
    w: 96,
    h: 96,
    cls: "animate-shard-18",
    delay: "-2s",
    points: "12,10 86,20 72,88 10,72",
  },
  {
    top: "64%",
    left: "84%",
    w: 108,
    h: 108,
    cls: "animate-shard-25",
    delay: "-9s",
    points: "18,8 92,28 78,92 8,64",
  },
  {
    top: "38%",
    left: "88%",
    w: 76,
    h: 76,
    cls: "animate-shard-18",
    delay: "-7s",
    points: "8,18 82,6 90,74 22,90",
  },
];

export function AnimatedBackground() {
  const [tabHidden, setTabHidden] = React.useState(false);
  const parallaxRef = React.useRef<HTMLDivElement>(null);
  const shiftOrbRef = React.useRef<HTMLDivElement>(null);
  const ambientWashRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onVis = () => setTabHidden(document.visibilityState === "hidden");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  React.useEffect(() => {
    const el = parallaxRef.current;
    const shiftOrb = shiftOrbRef.current;
    const wash = ambientWashRef.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const docH =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      const ratio = Math.min(1, Math.max(0, window.scrollY / docH));
      const offset = Math.min(160, window.scrollY * 0.05);
      el.style.transform = `translate3d(0, ${-offset.toFixed(1)}px, 0)`;

      if (shiftOrb) {
        const xShift = Math.sin(ratio * Math.PI * 2) * 90;
        const yShift = (ratio - 0.5) * 140;
        const scale = 0.94 + Math.sin(ratio * Math.PI) * 0.18;
        shiftOrb.style.transform = `translate3d(${xShift.toFixed(1)}px, ${yShift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      }

      if (wash) {
        const hueShift = (ratio * 18).toFixed(1);
        wash.style.opacity = (0.14 + Math.sin(ratio * Math.PI) * 0.16).toFixed(3);
        wash.style.transform = `translate3d(${((ratio - 0.5) * -120).toFixed(1)}px, 0, 0) rotate(${hueShift}deg)`;
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050807]",
        tabHidden && "bg-loop-paused"
      )}
    >
      {/* Full-page subtle grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-100" />

      {/* Scroll-driven atmospheric light shift */}
      <div
        ref={ambientWashRef}
        className="absolute -inset-x-24 top-[15%] h-[520px] rounded-full opacity-20 blur-[140px] will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 50%, rgba(158,255,31,0.22), rgba(16,185,129,0.12) 55%, transparent 78%)",
        }}
      />

      {/* Continuous Seamless Looping Aurora Orbs */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <div
          className="animate-orb-a absolute -top-44 left-1/2 h-[560px] w-[840px] -translate-x-1/2 rounded-full opacity-[0.34] blur-[130px]"
          style={{
            background:
              "radial-gradient(circle, rgba(163,230,53,0.48) 0%, rgba(34,197,94,0.24) 48%, transparent 76%)",
          }}
        />

        <div
          ref={shiftOrbRef}
          className="absolute top-[36%] left-[12%] h-[460px] w-[460px] rounded-full opacity-[0.26] blur-[130px] will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(74,222,128,0.42) 0%, rgba(158,255,31,0.18) 45%, transparent 74%)",
          }}
        />

        <div
          className="animate-orb-a absolute -bottom-40 right-[-100px] h-[520px] w-[520px] rounded-full opacity-[0.26] blur-[130px]"
          style={{
            animationDelay: "-12s",
            background:
              "radial-gradient(circle, rgba(132,204,22,0.42) 0%, transparent 72%)",
          }}
        />
      </div>

      {/* 21st.dev Continuous Moving Grid Light Beams */}
      <div className="absolute inset-x-0 top-[22%] h-px overflow-hidden">
        <div className="animate-beam-x-10 h-px w-64 bg-gradient-to-r from-transparent via-lime-400/80 to-transparent" />
      </div>
      <div className="absolute inset-x-0 top-[56%] h-px overflow-hidden">
        <div
          className="animate-beam-x-16 h-px w-72 bg-gradient-to-r from-transparent via-emerald-400/65 to-transparent"
          style={{ animationDelay: "-7s" }}
        />
      </div>
      <div className="absolute inset-x-0 top-[82%] h-px overflow-hidden hidden sm:block">
        <div
          className="animate-beam-x-10 h-px w-56 bg-gradient-to-r from-transparent via-lime-300/60 to-transparent"
          style={{ animationDelay: "-4s" }}
        />
      </div>
      <div className="absolute inset-y-0 left-[24%] hidden w-px overflow-hidden md:block">
        <div className="animate-beam-y-14 h-56 w-px bg-gradient-to-b from-transparent via-lime-400/60 to-transparent" />
      </div>
      <div className="absolute inset-y-0 right-[22%] hidden w-px overflow-hidden md:block">
        <div
          className="animate-beam-y-14 h-56 w-px bg-gradient-to-b from-transparent via-emerald-400/50 to-transparent"
          style={{ animationDelay: "-6s" }}
        />
      </div>

      {/* Ambient drifting translucent glass shards */}
      <div className="hidden md:block">
        {GLASS_FLOATERS.map((g, i) => (
          <div
            key={i}
            className={cn("absolute opacity-[0.24]", g.cls)}
            style={{
              top: g.top,
              left: g.left,
              width: g.w,
              height: g.h,
              animationDelay: g.delay,
            }}
          >
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <polygon
                points={g.points}
                fill="rgba(163, 230, 53, 0.08)"
                stroke="rgba(163, 230, 53, 0.36)"
                strokeWidth="1"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Subtle floating neon particles */}
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className={cn(
            "absolute rounded-full bg-lime-300 shadow-[0_0_10px_rgba(163,230,53,0.85)]",
            p.dur,
            idx > 4 && "hidden sm:block"
          )}
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
          }}
        />
      ))}

      {/* Subtle moving grain/noise texture */}
      <div className="bg-grain-texture animate-grain-8 absolute -inset-4 opacity-[0.06]" />
    </div>
  );
}

export default AnimatedBackground;
