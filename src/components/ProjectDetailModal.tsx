"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import ActionButton from "@/components/ui/ActionButton";
import { cn } from "@/lib/utils";

export interface ProjectDetailModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectDetailModal({
  project,
  projects,
  onClose,
  onSelectProject,
}: ProjectDetailModalProps) {
  const [entered, setEntered] = React.useState(false);

  React.useEffect(() => {
    if (!project) {
      setEntered(false);
      return;
    }
    const id = requestAnimationFrame(() => setEntered(true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(id);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project || typeof document === "undefined") return null;

  const currentIdx = projects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIdx > 0 ? projects[currentIdx - 1] : projects[projects.length - 1];
  const nextProject =
    currentIdx < projects.length - 1 ? projects[currentIdx + 1] : projects[0];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-[70] flex w-screen max-w-full items-center justify-center p-3 sm:p-6"
    >
      {/* Full-screen backdrop */}
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 bg-[#040605]/90 backdrop-blur-xl transition-opacity duration-400",
          entered ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Transitioning Full-Screen Card */}
      <div
        className={cn(
          "relative z-10 flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl border border-lime-400/20 bg-zinc-950/95 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:max-h-[92vh] sm:max-w-4xl",
          entered
            ? "translate-y-0 scale-100 opacity-100 blur-0"
            : "translate-y-6 scale-[0.96] opacity-0 blur-[8px]"
        )}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-lime-300 uppercase">
            <Layers className="h-3.5 w-3.5" />
            {project.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-lime-400/40 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <h2
            id="project-detail-title"
            className="m-0 font-display text-2xl font-extrabold text-white sm:text-4xl"
          >
            {project.title}
          </h2>

          <p className="m-0 mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {project.description}
          </p>

          <div className="mt-6 rounded-2xl border border-lime-400/20 bg-lime-400/[0.05] p-5">
            <p className="m-0 font-mono text-xs tracking-wider text-lime-300 uppercase">
              My Contribution
            </p>
            <p className="m-0 mt-2 text-sm leading-relaxed text-zinc-200">
              {project.contribution}
            </p>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="mt-6">
              <p className="m-0 mb-3 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                Key Features Implemented
              </p>
              <ul className="m-0 list-none space-y-2.5 p-0">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.technologies.length > 0 && (
            <div className="mt-6">
              <p className="m-0 mb-2.5 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.links.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.links.map((link, idx) => (
                <ActionButton
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={idx === 0 ? "primary" : "secondary"}
                  size="md"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" />
                </ActionButton>
              ))}
            </div>
          )}
        </div>

        {/* Footer Prev/Next */}
        <div className="flex items-center justify-between border-t border-white/10 bg-black/40 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-lime-300 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          <span className="font-mono text-[11px] text-zinc-500">
            {currentIdx + 1} / {projects.length}
          </span>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-lime-300 cursor-pointer"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default ProjectDetailModal;
