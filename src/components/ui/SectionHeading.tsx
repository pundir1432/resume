"use client";

import * as React from "react";
import Reveal from "@/components/motion/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow: string;
  chapter?: string;
  title: string;
  description?: string;
  highlightWords?: string[];
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  chapter,
  title,
  description,
  highlightWords = [],
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "mb-12 md:mb-14",
        centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      <Reveal variant="fade-up" delay={0} duration={500}>
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/[0.06] px-3 py-1 text-xs font-medium tracking-wider text-lime-300 uppercase",
            centered && "mx-auto"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.95)]" />
          {chapter && (
            <span className="font-mono text-[10px] text-lime-200/80">
              {chapter} /
            </span>
          )}
          {eyebrow}
        </div>
      </Reveal>

      <TextReveal
        as="h2"
        text={title}
        delay={80}
        stagger={50}
        highlightWords={highlightWords}
        highlightClassName="lime-text-sheen"
        className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]"
      />

      {description && (
        <Reveal variant="blur" delay={180} duration={650}>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export default SectionHeading;
