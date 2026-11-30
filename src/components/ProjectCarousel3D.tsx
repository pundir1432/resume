"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import ProjectCard from "@/components/ProjectCard";

export interface ProjectCarousel3DProps {
  projects: ProjectItem[];
  onOpenProject: (project: ProjectItem) => void;
}

const CYCLE_SECONDS = 5.0; // ~5s smooth continuous cycle

function wrapOffset(rawOffset: number, count: number): number {
  const half = count / 2;
  let o = ((rawOffset % count) + count) % count;
  if (o > half) o -= count;
  return o;
}

export function ProjectCarousel3D({
  projects,
  onOpenProject,
}: ProjectCarousel3DProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const stateRef = React.useRef({
    progress: 0,
    targetDelta: 0,
    hovered: false,
    speedFactor: 1,
    inView: true,
    reduced: false,
  });

  const ringProjects = React.useMemo(() => {
    if (projects.length >= 6) return projects;
    const out: ProjectItem[] = [];
    while (out.length < 6 && projects.length > 0) {
      out.push(...projects);
    }
    return out;
  }, [projects]);

  const N = ringProjects.length;

  React.useEffect(() => {
    if (typeof window === "undefined" || N === 0) return;

    const st = stateRef.current;
    st.reduced = Boolean(
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    );

    const getLayoutConfig = () => {
      const vw = window.innerWidth;
      if (vw < 640) {
        return {
          spacing: 270,
          maxRotY: 9,
          arcDrop: 10,
          scaleDrop: 0.12,
          visibleCutoff: 1.85,
          fadeStart: 1.35,
        };
      }
      if (vw < 1024) {
        return {
          spacing: 325,
          maxRotY: 14,
          arcDrop: 12,
          scaleDrop: 0.13,
          visibleCutoff: 2.35,
          fadeStart: 1.8,
        };
      }
      return {
        spacing: 380,
        maxRotY: 16,
        arcDrop: 14,
        scaleDrop: 0.13,
        visibleCutoff: 2.75,
        fadeStart: 2.15,
      };
    };

    let cfg = getLayoutConfig();
    const onResize = () => {
      cfg = getLayoutConfig();
    };
    window.addEventListener("resize", onResize, { passive: true });

    const stage = stageRef.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        st.inView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    if (stage) io.observe(stage);

    let raf = 0;
    let lastTime = performance.now();

    const renderCards = () => {
      for (let i = 0; i < N; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const off = wrapOffset(i - st.progress, N);
        const absOff = Math.abs(off);

        if (absOff >= cfg.visibleCutoff) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          el.style.visibility = "hidden";
          continue;
        }

        el.style.visibility = "visible";

        const tx = off * cfg.spacing * (1 - Math.min(0.06, absOff * 0.02));
        const ty =
          Math.pow(absOff, 1.35) * cfg.arcDrop -
          (1 - Math.min(1, absOff)) * 6;
        const scale = Math.max(0.7, 1.02 - absOff * cfg.scaleDrop);
        const rotY = Math.max(-30, Math.min(30, -off * cfg.maxRotY));
        const tz = -Math.pow(absOff, 1.35) * 48;

        let opacity = 1 - Math.min(0.4, absOff * 0.15);
        if (absOff > cfg.fadeStart) {
          const t =
            (absOff - cfg.fadeStart) /
            Math.max(0.1, cfg.visibleCutoff - cfg.fadeStart);
          opacity *= Math.max(0, 1 - t);
        }

        const zIndex = Math.round(50 - absOff * 10);

        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) scale(${scale.toFixed(4)}) rotateY(${rotY.toFixed(2)}deg)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = opacity > 0.35 ? "auto" : "none";
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      if (st.inView && document.visibilityState === "visible") {
        const targetSpeed = st.reduced || st.hovered ? 0 : 1;
        st.speedFactor += (targetSpeed - st.speedFactor) * Math.min(1, dt * 5);

        // Continuous LEFT -> CENTER -> RIGHT flow
        st.progress -= (dt / CYCLE_SECONDS) * st.speedFactor;

        if (Math.abs(st.targetDelta) > 0.001) {
          const step = st.targetDelta * Math.min(1, dt * 6);
          st.progress += step;
          st.targetDelta -= step;
        }

        renderCards();
      }

      raf = requestAnimationFrame(tick);
    };

    renderCards();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [N]);

  const nudge = (delta: number) => {
    stateRef.current.targetDelta += delta;
  };

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => {
        stateRef.current.hovered = true;
      }}
      onMouseLeave={() => {
        stateRef.current.hovered = false;
      }}
      className="relative w-full overflow-hidden py-6 sm:py-10"
      style={{
        perspective: "1500px",
        maskImage:
          "linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)",
      }}
    >
      {/* 3D Carousel Track */}
      <div
        className="relative mx-auto flex h-[505px] w-full items-center justify-center sm:h-[520px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {ringProjects.map((project, idx) => (
          <div
            key={`${project.id}-${idx}`}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="absolute w-[min(300px,calc(100vw-44px))] sm:w-[325px] lg:w-[345px] will-change-transform"
            style={{
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
          >
            <div className="h-[465px] sm:h-[475px]">
              <ProjectCard project={project} onOpenProject={onOpenProject} />
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Shift carousel left"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-zinc-950/80 text-zinc-300 backdrop-blur-md transition-colors hover:border-lime-400/50 hover:text-lime-300 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
          Hover to pause • Click Live Site to open
        </span>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Shift carousel right"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-zinc-950/80 text-zinc-300 backdrop-blur-md transition-colors hover:border-lime-400/50 hover:text-lime-300 cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default ProjectCarousel3D;
