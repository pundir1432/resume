"use client";

import * as React from "react";
import { ArrowUpRight, Layers, Maximize2 } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import SpotlightCard from "@/components/motion/SpotlightCard";
import ActionButton from "@/components/ui/ActionButton";

export interface ProjectCardProps {
  project: ProjectItem;
  onOpenProject?: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onOpenProject }: ProjectCardProps) {
  return (
    <SpotlightCard
      data-cursor="view"
      className="group relative h-full overflow-hidden border-white/10 bg-zinc-950/90 p-5 sm:p-6"
    >
      {/* Top 21st.dev sweeping border shimmer on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px -translate-x-full bg-gradient-to-r from-transparent via-lime-400/80 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
      />

      <div className="flex h-full flex-col justify-between">
        <div
          onClick={() => onOpenProject?.(project)}
          className={onOpenProject ? "cursor-pointer" : undefined}
        >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-lime-300 uppercase">
            <Layers className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{project.category}</span>
          </span>
          {onOpenProject && (
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-zinc-500 transition-colors group-hover:text-lime-300">
              <Maximize2 className="h-3 w-3" />
              Details
            </span>
          )}
        </div>

        <h3 className="m-0 mt-2.5 line-clamp-2 font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-lime-200 sm:text-[19px]">
          {project.title}
        </h3>

        <p className="m-0 mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
          {project.description}
        </p>

        <p className="m-0 mt-2.5 line-clamp-2 text-xs leading-relaxed text-zinc-300">
          <span className="font-mono text-lime-300">Contribution: </span>
          {project.contribution}
        </p>

        {project.technologies.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300 transition-colors group-hover:border-lime-400/25"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 6 && (
              <span className="rounded-full border border-lime-400/20 bg-lime-400/10 px-2 py-0.5 font-mono text-[10px] text-lime-300">
                +{project.technologies.length - 6}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Live Links (stopPropagation so clicking Live Site always opens the URL directly) */}
      <div
        className="relative z-30 mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-3.5"
        onClick={(e) => e.stopPropagation()}
      >
        {project.links.length > 0 ? (
          project.links.map((link, idx) => (
            <ActionButton
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              magnetic={false}
              variant={idx === 0 ? "primary" : "secondary"}
              size="sm"
            >
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </ActionButton>
          ))
        ) : (
          <ActionButton
            onClick={() => onOpenProject?.(project)}
            magnetic={false}
            variant="secondary"
            size="sm"
          >
            View Overview
            <Maximize2 className="h-3.5 w-3.5" />
          </ActionButton>
        )}
        </div>
      </div>
    </SpotlightCard>
  );
}

export default ProjectCard;
