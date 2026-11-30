"use client";

import * as React from "react";
import Image from "next/image";
import { PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export interface IntroAnimationProps {
  /** Whether the background PANKAJ / PUNDIR typography should reveal now (Step 2, after main content). */
  showBackdropText?: boolean;
  /** Called once the initial portrait reveal finishes so left-column typing can start. */
  onPortraitRevealed?: () => void;
  /** Skip animation immediately (when intro already played this session or reduced motion). */
  skipIntro?: boolean;
}

export function IntroAnimation({
  showBackdropText = false,
  onPortraitRevealed,
  skipIntro = false,
}: IntroAnimationProps) {
  const [portraitVisible, setPortraitVisible] = React.useState(skipIntro);
  const [hovered, setHovered] = React.useState(false);

  const stageRef = React.useRef<HTMLDivElement>(null);
  const portraitRef = React.useRef<HTMLDivElement>(null);
  const backdropTextRef = React.useRef<HTMLDivElement>(null);
  const sheenRef = React.useRef<HTMLDivElement>(null);
  const rafRef = React.useRef<number>(0);

  React.useEffect(() => {
    if (skipIntro) {
      setPortraitVisible(true);
      onPortraitRevealed?.();
      return;
    }

    // Step 1: Reveal portrait smoothly on mount
    const tShow = window.setTimeout(() => {
      setPortraitVisible(true);
    }, 60);

    const tDone = window.setTimeout(() => {
      onPortraitRevealed?.();
    }, 780);

    return () => {
      window.clearTimeout(tShow);
      window.clearTimeout(tDone);
    };
  }, [skipIntro, onPortraitRevealed]);

  React.useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!portraitVisible || e.pointerType !== "mouse") return;
    const stage = stageRef.current;
    const portrait = portraitRef.current;
    const backdrop = backdropTextRef.current;
    const sheen = sheenRef.current;
    if (!stage || !portrait) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = stage.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const nx = px - 0.5; // -0.5 to +0.5
      const ny = py - 0.5;

      // Mouse left -> slight left tilt; mouse right -> slight right tilt
      const rotY = (nx * 11).toFixed(2);
      const rotX = (-ny * 8).toFixed(2);
      const moveX = (nx * 16).toFixed(1);
      const moveY = (ny * 12).toFixed(1);

      portrait.style.transform = `perspective(1000px) translate3d(${moveX}px, ${moveY}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.035)`;

      // Subtle opposite parallax on background typography
      if (backdrop) {
        backdrop.style.transform = `translate3d(${(-nx * 12).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px, 0)`;
      }

      // Light reflection following cursor
      if (sheen) {
        sheen.style.setProperty("--img-spot-x", `${(px * 100).toFixed(1)}%`);
        sheen.style.setProperty("--img-spot-y", `${(py * 100).toFixed(1)}%`);
      }
    });
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") setHovered(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (portraitRef.current) {
      portraitRef.current.style.transform =
        "perspective(1000px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)";
    }
    if (backdropTextRef.current) {
      backdropTextRef.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  return (
    <div
      ref={stageRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex h-[410px] w-full max-w-[500px] items-end justify-center overflow-visible sm:h-[470px] lg:h-[520px]"
    >
      {/* Soft Neon-Green Glow behind portrait (intensifies subtly on hover) */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 left-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] transition-all duration-[1000ms] ease-out sm:h-[380px] sm:w-[380px]",
          portraitVisible
            ? hovered
              ? "scale-110 opacity-75"
              : "scale-100 opacity-50"
            : "scale-75 opacity-0"
        )}
        style={{
          background:
            "radial-gradient(circle, rgba(158,255,31,0.44) 0%, rgba(34,197,94,0.22) 52%, transparent 78%)",
        }}
      />

      {/* Step 2 Background Hero Typography ("PANKAJ" / "PUNDIR") - reveals after main left content */}
      <div
        ref={backdropTextRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[6%] z-0 flex flex-col items-center transition-transform duration-300 ease-out will-change-transform select-none"
      >
        <span
          className={cn(
            "font-poster text-[86px] leading-[0.84] tracking-[0.04em] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:text-[118px] lg:text-[132px]",
            "bg-gradient-to-b from-lime-300 via-lime-400 to-emerald-500/40 bg-clip-text text-transparent",
            showBackdropText
              ? "translate-y-0 scale-100 opacity-90 blur-0"
              : "translate-y-5 scale-95 opacity-0 blur-[10px]"
          )}
        >
          {PROFILE.firstName}
        </span>
        <span
          className={cn(
            "font-poster text-[86px] leading-[0.84] tracking-[0.04em] transition-all duration-[950ms] delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:text-[118px] lg:text-[132px]",
            "poster-outline-text",
            showBackdropText
              ? "translate-y-0 scale-100 opacity-80 blur-0"
              : "translate-y-5 scale-95 opacity-0 blur-[10px]"
          )}
        >
          {PROFILE.lastName}
        </span>
      </div>

      {/* Step 1 Portrait Reveal + Interactive Hover 3D Tilt / Light Sheen */}
      <div
        ref={portraitRef}
        className={cn(
          "relative z-10 flex h-full w-full items-end justify-center transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
          !hovered && "duration-[950ms]",
          portraitVisible
            ? "translate-y-0 scale-100 opacity-100 blur-0"
            : "translate-y-7 scale-[0.92] opacity-0 blur-[12px]"
        )}
        style={{
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 78%, rgba(0,0,0,0.45) 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 78%, rgba(0,0,0,0.45) 90%, transparent 100%)",
        }}
      >
        <Image
          src={PROFILE.portraitCutoutUrl}
          alt={PROFILE.name}
          width={320}
          height={566}
          priority
          className={cn(
            "h-[90%] w-auto max-w-full object-contain object-bottom select-none transition-[filter] duration-300",
            hovered
              ? "drop-shadow-[0_24px_55px_rgba(158,255,31,0.28)]"
              : "drop-shadow-[0_20px_50px_rgba(158,255,31,0.18)]"
          )}
        />

        {/* Cursor-following light reflection overlay */}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-300",
            hovered ? "opacity-100" : "opacity-0"
          )}
          style={
            {
              "--img-spot-x": "50%",
              "--img-spot-y": "40%",
              background:
                "radial-gradient(240px circle at var(--img-spot-x) var(--img-spot-y), rgba(190, 242, 100, 0.16), transparent 70%)",
              mixBlendMode: "screen",
            } as React.CSSProperties
          }
        />
      </div>
    </div>
  );
}

export default IntroAnimation;
