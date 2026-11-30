"use client";

import * as React from "react";
import {
  Atom,
  Layers,
  Smartphone,
  Plug,
  Gauge,
  Code2,
} from "lucide-react";
import type { ServiceItem } from "@/data/portfolio";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { cn } from "@/lib/utils";

const ICONS: Record<ServiceItem["iconName"], React.ReactNode> = {
  atom: <Atom className="h-5 w-5" />,
  layers: <Layers className="h-5 w-5" />,
  smartphone: <Smartphone className="h-5 w-5" />,
  plug: <Plug className="h-5 w-5" />,
  gauge: <Gauge className="h-5 w-5" />,
  code: <Code2 className="h-5 w-5" />,
};

export interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  isDimmed?: boolean;
  onHoverChange?: (hovered: boolean) => void;
}

export function ServiceCard({
  service,
  index,
  isDimmed = false,
  onHoverChange,
}: ServiceCardProps) {
  return (
    <SpotlightCard
      tilt
      maxTilt={2.5}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
      className={cn(
        "group relative h-full overflow-hidden p-6 transition-all duration-300",
        isDimmed
          ? "opacity-55 scale-[0.985]"
          : "opacity-100 hover:-translate-y-1 hover:border-lime-400/35 hover:shadow-[0_18px_45px_-18px_rgba(158,255,31,0.22)]"
      )}
    >
      {/* Top horizontal light shimmer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px -translate-x-full bg-gradient-to-r from-transparent via-lime-400/80 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />

      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-lime-400/25 bg-lime-400/10 text-lime-300 transition-all duration-300 group-hover:scale-110 group-hover:border-lime-400/50 group-hover:bg-lime-400/20 group-hover:shadow-[0_0_20px_-4px_rgba(158,255,31,0.45)]">
              {ICONS[service.iconName]}
            </div>
            <div className="flex items-center gap-2">
              {typeof index === "number" && (
                <span className="font-mono text-[10px] text-zinc-600 transition-colors group-hover:text-lime-400/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400 transition-colors group-hover:border-lime-400/25 group-hover:text-lime-300">
                {service.highlight}
              </span>
            </div>
          </div>

          <h3 className="m-0 mt-5 font-display text-lg font-bold text-white transition-colors group-hover:text-lime-100">
            {service.title}
          </h3>
          <p className="m-0 mt-2.5 text-sm leading-relaxed text-zinc-400">
            {service.description}
          </p>
        </div>

        <div className="relative mt-6 h-[1.5px] w-full overflow-hidden rounded-full bg-white/[0.06]">
          <div className="h-full w-full origin-left scale-x-[0.28] bg-gradient-to-r from-lime-400 via-emerald-400 to-lime-300 opacity-50 transition-all duration-500 ease-out group-hover:scale-x-100 group-hover:opacity-100" />
        </div>
      </div>
    </SpotlightCard>
  );
}

export default ServiceCard;
