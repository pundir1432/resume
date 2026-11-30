"use client";

import * as React from "react";
import type { SkillItem } from "@/data/portfolio";
import SkillIcon from "@/components/SkillIcon";
import { cn } from "@/lib/utils";

export interface SkillCardProps {
  skill: SkillItem;
  featured?: boolean;
}

export function SkillCard({ skill, featured = false }: SkillCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const iconRef = React.useRef<HTMLDivElement>(null);
  const rafRef = React.useRef<number>(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const card = cardRef.current;
    const icon = iconRef.current;
    if (!card) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const nx = x / rect.width - 0.5; // -0.5 .. 0.5
      const ny = y / rect.height - 0.5;

      card.style.setProperty("--spot-x", `${x.toFixed(1)}px`);
      card.style.setProperty("--spot-y", `${y.toFixed(1)}px`);

      // Subtle 3D tilt + lift + slight cursor attraction
      const rotY = (nx * 10).toFixed(2);
      const rotX = (-ny * 9).toFixed(2);
      const moveX = (nx * 6).toFixed(1);
      const moveY = (ny * 5 - 4).toFixed(1);

      card.style.transform = `perspective(900px) translate3d(${moveX}px, ${moveY}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;

      // Icon subtly moves toward cursor, scales, and rotates
      if (icon) {
        const ix = (nx * 8).toFixed(1);
        const iy = (ny * 8).toFixed(1);
        const iRot = (nx * 10).toFixed(1);
        icon.style.transform = `translate3d(${ix}px, ${iy}px, 0) scale(1.12) rotate(${iRot}deg)`;
      }
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const card = cardRef.current;
    const icon = iconRef.current;
    if (card) {
      card.style.transform =
        "perspective(900px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)";
    }
    if (icon) {
      icon.style.transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
    }
  };

  React.useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "spotlight-card spotlight-border group relative h-full overflow-hidden rounded-2xl border transition-[transform,border-color,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        featured
          ? "border-lime-400/20 bg-gradient-to-br from-lime-400/[0.07] via-zinc-950/90 to-zinc-950/95 p-5 sm:p-6"
          : "border-white/[0.09] bg-zinc-950/80 p-4 sm:p-5",
        "backdrop-blur-xl hover:border-lime-400/45 hover:shadow-[0_22px_50px_-18px_rgba(163,230,53,0.22)]"
      )}
      style={
        {
          "--spot-color": `${skill.accent}2b`,
        } as React.CSSProperties
      }
    >
      {/* Top animated highlight edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px -translate-x-full bg-gradient-to-r from-transparent via-lime-400/80 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-3">
          {/* Interactive Skill Icon */}
          <div
            ref={iconRef}
            className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-transform duration-300 ease-out will-change-transform group-hover:border-lime-400/35"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-xl opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-50"
              style={{ backgroundColor: skill.accent }}
            />
            <span className="relative z-10">
              <SkillIcon name={skill.name} accent={skill.accent} />
            </span>
          </div>

          {/* Non-numeric active stack indicator */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400 transition-colors group-hover:border-lime-400/30 group-hover:text-lime-300">
            <span
              className="h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-125"
              style={{
                backgroundColor: skill.accent,
                boxShadow: `0 0 8px ${skill.accent}`,
              }}
            />
            {skill.category}
          </span>
        </div>

        <div>
          <h3 className="m-0 font-display text-base font-bold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
            {skill.name}
          </h3>

          {/* Subtle interactive accent rail (no fake percentage) */}
          <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.07]">
            <div
              className="h-full w-1/3 rounded-full opacity-60 transition-all duration-500 ease-out group-hover:w-full group-hover:opacity-100"
              style={{
                background: `linear-gradient(90deg, ${skill.accent}, rgba(163,230,53,0.9))`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillCard;
