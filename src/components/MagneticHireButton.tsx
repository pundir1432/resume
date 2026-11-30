"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MagneticHireButtonProps {
  onClick: (e: React.MouseEvent) => void;
  href?: string;
  label?: string;
  className?: string;
}

const ATTRACTION_RADIUS = 115; // 80-120px attraction zone around button
const LINE_COUNT = 5;
const LINE_SPREAD = [-2, -1, 0, 1, 2];

export function MagneticHireButton({
  onClick,
  href = "#contact",
  label = "Hire Me",
  className,
}: MagneticHireButtonProps) {
  const anchorWrapRef = React.useRef<HTMLDivElement>(null);
  const btnRef = React.useRef<HTMLAnchorElement>(null);
  const svgRef = React.useRef<SVGSVGElement>(null);
  const pathRefs = React.useRef<(SVGPathElement | null)[]>([]);
  const cursorRingRef = React.useRef<SVGCircleElement>(null);

  const [mounted, setMounted] = React.useState(false);
  const rawId = React.useId();
  const filterId = `magnetic-neon-${rawId.replace(/:/g, "")}`;

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!mounted || typeof window === "undefined") return;
    const fine = window.matchMedia?.("(pointer: fine)").matches;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const wrap = anchorWrapRef.current;
    const btn = btnRef.current;
    const svg = svgRef.current;
    if (!wrap || !btn || !svg) return;

    let mouseX = -9999;
    let mouseY = -9999;
    let hasMouse = false;

    // Spring physics state for button pull
    let curX = 0;
    let curY = 0;
    let curScale = 1;
    let vx = 0;
    let vy = 0;
    let vs = 0;

    // Smoothed field strength & dash phase
    let smoothStrength = 0;
    let dashPhase = 0;
    let raf = 0;
    let lastTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      hasMouse = true;
    };

    const onMouseLeaveWindow = () => {
      hasMouse = false;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const rect = wrap.getBoundingClientRect();
      const btnCenterX = rect.left + rect.width / 2;
      const btnCenterY = rect.top + rect.height / 2;

      let targetStrength = 0;
      if (hasMouse && rect.width > 0) {
        const dxEdge = Math.max(rect.left - mouseX, 0, mouseX - rect.right);
        const dyEdge = Math.max(rect.top - mouseY, 0, mouseY - rect.bottom);
        const edgeDist = Math.hypot(dxEdge, dyEdge);

        if (edgeDist < ATTRACTION_RADIUS) {
          const raw = 1 - edgeDist / ATTRACTION_RADIUS;
          // Smooth distance-based curve
          targetStrength = raw * raw * (3 - 2 * raw);
        }
      }

      smoothStrength += (targetStrength - smoothStrength) * Math.min(1, dt * 12);

      // Magnetic target pull toward cursor
      let targetX = 0;
      let targetY = 0;
      let targetScale = 1;

      if (targetStrength > 0.001) {
        const dxCenter = mouseX - btnCenterX;
        const dyCenter = mouseY - btnCenterY;
        const maxPullX = 16;
        const maxPullY = 13;
        targetX = Math.max(
          -maxPullX,
          Math.min(maxPullX, dxCenter * 0.24 * targetStrength)
        );
        targetY = Math.max(
          -maxPullY,
          Math.min(maxPullY, dyCenter * 0.3 * targetStrength)
        );
        targetScale = 1 + 0.075 * targetStrength;
      }

      // Damped spring integration
      const stiffness = 240;
      const damping = 18;
      const ax = (targetX - curX) * stiffness - vx * damping;
      const ay = (targetY - curY) * stiffness - vy * damping;
      const as = (targetScale - curScale) * stiffness - vs * damping;

      vx += ax * dt;
      vy += ay * dt;
      vs += as * dt;
      curX += vx * dt;
      curY += vy * dt;
      curScale += vs * dt;

      btn.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(${curScale.toFixed(4)})`;

      // Dynamic neon glow intensity
      if (smoothStrength > 0.01) {
        const glowAlpha = (0.28 + 0.57 * smoothStrength).toFixed(2);
        const glowBlur = (18 + 26 * smoothStrength).toFixed(1);
        btn.style.boxShadow = `0 0 ${glowBlur}px rgba(163, 230, 53, ${glowAlpha}), 0 0 0 1px rgba(190, 242, 100, ${(0.35 + 0.55 * smoothStrength).toFixed(2)})`;
      } else {
        btn.style.boxShadow = "";
      }

      // Render 5 dynamic curved magnetic flux lines: CURSOR -> HIRE ME BUTTON
      if (smoothStrength > 0.015 && hasMouse) {
        svg.style.opacity = "1";
        dashPhase -= dt * (44 + 56 * smoothStrength);

        const liveCenterX = btnCenterX + curX;
        const liveCenterY = btnCenterY + curY;

        // Direction vector from cursor to live button center
        const vxDir = liveCenterX - mouseX;
        const vyDir = liveCenterY - mouseY;
        const dist = Math.max(1, Math.hypot(vxDir, vyDir));
        const ux = vxDir / dist;
        const uy = vyDir / dist;

        // Perpendicular normal
        const nx = -uy;
        const ny = ux;

        // End point snaps cleanly onto the facing perimeter of the button
        const halfW = (rect.width * curScale) / 2;
        const halfH = (rect.height * curScale) / 2;
        const tEdge =
          dist > 1
            ? Math.min(
                halfW / Math.max(0.01, Math.abs(ux)),
                halfH / Math.max(0.01, Math.abs(uy))
              )
            : 0;
        const clampEdge = Math.min(dist * 0.72, tEdge);
        const baseEndX = liveCenterX - ux * clampEdge;
        const baseEndY = liveCenterY - uy * clampEdge;

        const baseStartX = mouseX + ux * 6;
        const baseStartY = mouseY + uy * 6;

        for (let i = 0; i < LINE_COUNT; i++) {
          const path = pathRefs.current[i];
          if (!path) continue;
          const idxSpread = LINE_SPREAD[i];
          const isCenter = idxSpread === 0;

          // Spread slightly at cursor, curve naturally, converge onto button edge
          const sx = baseStartX + nx * idxSpread * 3.2;
          const sy = baseStartY + ny * idxSpread * 3.2;

          const ex = baseEndX + nx * idxSpread * (7.5 - smoothStrength * 2.5);
          const ey = baseEndY + ny * idxSpread * (7.5 - smoothStrength * 2.5);

          const midX = (sx + ex) / 2;
          const midY = (sy + ey) / 2;

          // Bow outward gracefully proportional to distance & line slot
          const curveAmt = idxSpread * Math.min(24, dist * 0.19);
          const qx = midX + nx * curveAmt;
          const qy = midY + ny * curveAmt;

          path.setAttribute(
            "d",
            `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
          );

          const lineOpacity =
            smoothStrength * (isCenter ? 0.92 : Math.abs(idxSpread) === 1 ? 0.68 : 0.44);
          path.style.opacity = lineOpacity.toFixed(3);
          path.style.strokeDashoffset = `${(dashPhase + i * 3.5).toFixed(1)}`;
        }

        if (cursorRingRef.current) {
          cursorRingRef.current.setAttribute("cx", mouseX.toFixed(1));
          cursorRingRef.current.setAttribute("cy", mouseY.toFixed(1));
          cursorRingRef.current.setAttribute(
            "r",
            (9 + 6 * smoothStrength).toFixed(1)
          );
          cursorRingRef.current.style.opacity = (
            smoothStrength * 0.65
          ).toFixed(3);
        }
      } else {
        svg.style.opacity = "0";
        if (cursorRingRef.current) {
          cursorRingRef.current.style.opacity = "0";
        }
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeaveWindow);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onMouseLeaveWindow);
    };
  }, [mounted]);

  return (
    <>
      <div ref={anchorWrapRef} className="relative inline-flex">
        <a
          ref={btnRef}
          href={href}
          onClick={onClick}
          className={cn(
            "group relative inline-flex items-center gap-1.5 rounded-full bg-lime-400 px-4 py-1.5 text-xs font-semibold text-zinc-950 transition-colors duration-200 hover:bg-lime-300 no-underline will-change-transform",
            className
          )}
        >
          <span>{label}</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* Viewport-wide unclipped SVG magnetic field overlay */}
      {mounted && (
        <svg
          ref={svgRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60] hidden h-full w-full opacity-0 transition-opacity duration-200 md:block"
        >
          <defs>
            <filter
              id={filterId}
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {LINE_SPREAD.map((spread, idx) => (
            <path
              key={idx}
              ref={(el) => {
                pathRefs.current[idx] = el;
              }}
              fill="none"
              stroke={spread === 0 ? "#bef264" : "#84cc16"}
              strokeWidth={spread === 0 ? 1.45 : 1.0}
              strokeLinecap="round"
              strokeDasharray={spread === 0 ? "8 5" : "6 6"}
              filter={`url(#${filterId})`}
              style={{ opacity: 0 }}
            />
          ))}

          <circle
            ref={cursorRingRef}
            r="10"
            fill="none"
            stroke="#a3e635"
            strokeWidth="1"
            strokeDasharray="3 3"
            filter={`url(#${filterId})`}
            style={{ opacity: 0 }}
          />
        </svg>
      )}
    </>
  );
}

export default MagneticHireButton;
