"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function CustomCursor() {
  const ringRef = React.useRef<HTMLDivElement>(null);
  const dotRef = React.useRef<HTMLDivElement>(null);
  const labelRef = React.useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia?.("(pointer: fine)").matches;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let raf = 0;
    let mode: "default" | "pointer" | "view" = "default";

    const updateMode = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return;
      const viewEl = target.closest("[data-cursor='view']");
      const pointerEl = target.closest(
        "a, button, [role='button'], [role='tab'], input, textarea"
      );

      const nextMode: typeof mode = viewEl
        ? "view"
        : pointerEl
        ? "pointer"
        : "default";

      if (nextMode !== mode) {
        mode = nextMode;
        const ring = ringRef.current;
        const label = labelRef.current;
        if (ring && label) {
          if (mode === "view") {
            ring.style.width = "56px";
            ring.style.height = "56px";
            ring.style.borderColor = "rgba(163, 230, 53, 0.85)";
            ring.style.backgroundColor = "rgba(163, 230, 53, 0.14)";
            label.style.opacity = "1";
          } else if (mode === "pointer") {
            ring.style.width = "40px";
            ring.style.height = "40px";
            ring.style.borderColor = "rgba(163, 230, 53, 0.7)";
            ring.style.backgroundColor = "rgba(163, 230, 53, 0.08)";
            label.style.opacity = "0";
          } else {
            ring.style.width = "26px";
            ring.style.height = "26px";
            ring.style.borderColor = "rgba(255, 255, 255, 0.35)";
            ring.style.backgroundColor = "transparent";
            label.style.opacity = "0";
          }
        }
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      updateMode(e.target);
    };

    const onLeave = () => {
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (dotRef.current) dotRef.current.style.opacity = "0";
    };

    const onEnter = () => {
      if (ringRef.current) ringRef.current.style.opacity = "1";
      if (dotRef.current) dotRef.current.style.opacity = "1";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden lg:block"
    >
      <div
        ref={ringRef}
        className={cn(
          "fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 ease-out backdrop-blur-[1px]"
        )}
        style={{
          width: 26,
          height: 26,
          borderColor: "rgba(255,255,255,0.35)",
          opacity: 0,
        }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[9px] font-bold tracking-widest text-lime-300 opacity-0 transition-opacity duration-150"
        >
          VIEW
        </span>
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.9)] transition-opacity duration-150"
        style={{ opacity: 0 }}
      />
    </div>
  );
}

export default CustomCursor;
