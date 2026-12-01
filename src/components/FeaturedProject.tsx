"use client";

import * as React from "react";
import { ArrowUpRight, Sparkles, Radio, CreditCard, ShoppingBag, Maximize2 } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDivider from "@/components/ui/SectionDivider";
import Reveal from "@/components/motion/Reveal";
import MaskReveal from "@/components/motion/MaskReveal";
import ScrollParallax from "@/components/motion/ScrollParallax";
import TextReveal from "@/components/motion/TextReveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import ActionButton from "@/components/ui/ActionButton";

export interface FeaturedProjectProps {
  onOpenProject: (project: ProjectItem) => void;
}

export function FeaturedProject({ onOpenProject }: FeaturedProjectProps) {
  const featured = PROJECTS[0];

  if (!featured) return null;

  return (
    <section id="featured-project" className="relative py-14 sm:py-24 lg:py-28">
      <SectionDivider className="mx-auto mb-12 sm:mb-16 lg:mb-20 max-w-6xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          chapter="05"
          eyebrow="Featured Project"
          title="Flagship real-time commerce & auction system"
          highlightWords={["real-time", "commerce"]}
        />

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Project Info */}
          <div className="lg:col-span-6">
            <Reveal variant="fade-up" delay={60} duration={600}>
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-lime-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                {featured.category}
              </span>
            </Reveal>

            <TextReveal
              as="h3"
              text={featured.title}
              delay={120}
              stagger={40}
              className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
            />

            <Reveal variant="blur" delay={220} duration={650}>
              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                {featured.description}
              </p>
            </Reveal>

            <Reveal variant="flip-up" delay={260} duration={720}>
              <div className="mt-5 rounded-2xl border border-lime-400/15 bg-lime-400/[0.04] p-4">
                <p className="m-0 font-mono text-[11px] tracking-wider text-lime-300 uppercase">
                  My Contribution
                </p>
                <p className="m-0 mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {featured.contribution}
                </p>
              </div>
            </Reveal>

            <Reveal variant="fade-up" delay={340} duration={650}>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {featured.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal variant="fade-up" delay={420} duration={650}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {featured.links[0] && (
                  <ActionButton
                    href={featured.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                  >
                    {featured.links[0].label}
                    <ArrowUpRight className="h-4 w-4" />
                  </ActionButton>
                )}
                <ActionButton
                  onClick={() => onOpenProject(featured)}
                  variant="secondary"
                  size="md"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Inspect Details
                </ActionButton>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: Parallax Interactive Architecture Preview */}
          <div className="lg:col-span-6">
            <ScrollParallax speed={0.05} scaleRange={[0.97, 1.02]}>
              <MaskReveal direction="right" delay={140} duration={850}>
                <SpotlightCard
                  tilt
                  maxTilt={2.5}
                  data-cursor="view"
                  onClick={() => onOpenProject(featured)}
                  className="group cursor-pointer overflow-hidden border-lime-400/20 bg-zinc-950/90 p-5 sm:p-7"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-lime-400" />
                      <span className="font-mono text-xs text-zinc-300">
                        BMG Buyer Architecture
                      </span>
                    </div>
                    <span className="rounded-full border border-lime-400/30 bg-lime-400/10 px-2.5 py-0.5 font-mono text-[10px] text-lime-300">
                      Click to expand
                    </span>
                  </div>

                  <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-transform duration-500 group-hover:-translate-y-0.5">
                      <ShoppingBag className="h-5 w-5 text-lime-300" />
                      <h4 className="m-0 mt-3 font-display text-sm font-bold text-white">
                        Dual Purchase Flows
                      </h4>
                      <p className="m-0 mt-1 text-xs leading-relaxed text-zinc-400">
                        Instant Buy Now checkout alongside timed Live Auction
                        bidding with automated winner email notifications.
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-transform duration-500 group-hover:-translate-y-0.5">
                      <Radio className="h-5 w-5 text-emerald-400" />
                      <h4 className="m-0 mt-3 font-display text-sm font-bold text-white">
                        Real-Time WebSockets
                      </h4>
                      <p className="m-0 mt-1 text-xs leading-relaxed text-zinc-400">
                        Live buyer-seller chat &amp; synchronized Redux global
                        state for high-volume auction data.
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 rounded-xl border border-lime-400/20 bg-gradient-to-r from-lime-400/[0.07] via-emerald-500/[0.04] to-transparent p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <CreditCard className="h-4 w-4 text-lime-300" />
                        <span className="font-display text-xs font-semibold text-white">
                          Stripe API Card Payment &amp; Node/MongoDB Backend
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-lime-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </SpotlightCard>
              </MaskReveal>
            </ScrollParallax>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProject;
