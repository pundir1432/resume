"use client";

import * as React from "react";
import { SERVICES } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDivider from "@/components/ui/SectionDivider";
import Reveal, { type RevealVariant } from "@/components/motion/Reveal";
import ServiceCard from "@/components/ServiceCard";

const SERVICE_VARIANTS: RevealVariant[] = [
  "slide-left",
  "flip-up",
  "slide-right",
  "zoom-blur",
  "skew-up",
  "scale",
];

export function Services() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const topRowRef = React.useRef<HTMLDivElement>(null);
  const bottomRowRef = React.useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);

  React.useEffect(() => {
    const sec = sectionRef.current;
    const topRow = topRowRef.current;
    const bottomRow = bottomRowRef.current;
    if (!sec || !topRow || !bottomRow) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      if (window.innerWidth < 1024) {
        topRow.style.transform = "translate3d(0, 0, 0)";
        bottomRow.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const center = rect.top + rect.height / 2;
      const norm = Math.max(-1, Math.min(1, (center - vh / 2) / (vh * 0.85)));
      const shift = norm * 26;

      topRow.style.transform = `translate3d(${(-shift).toFixed(1)}px, 0, 0)`;
      bottomRow.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const topServices = SERVICES.slice(0, 3);
  const bottomServices = SERVICES.slice(3);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative overflow-hidden py-14 sm:py-24 lg:py-28"
    >
      <SectionDivider className="mx-auto mb-12 sm:mb-16 lg:mb-20 max-w-6xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          chapter="06"
          eyebrow="What I Do"
          title="Services tailored for modern web products"
          highlightWords={["modern", "web", "products"]}
          description="From responsive UI systems to Next.js architecture and REST API integrations, built with clarity and performance in mind."
        />

        <p className="m-0 mb-3 font-mono text-[10px] tracking-widest text-lime-300/80 uppercase lg:hidden">
          Swipe cards horizontally →
        </p>

        {/* Dual-row opposing horizontal scroll drift on desktop + swipeable strip on mobile */}
        <div className="space-y-4 sm:space-y-5">
          <div
            ref={topRowRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 will-change-transform sm:gap-5 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
          >
            {topServices.map((service, idx) => (
              <Reveal
                key={service.id}
                variant={SERVICE_VARIANTS[idx % SERVICE_VARIANTS.length]}
                delay={idx * 75}
                duration={680}
                className="w-[82vw] max-w-[330px] shrink-0 snap-start sm:w-[320px] lg:w-auto lg:max-w-none"
              >
                <ServiceCard
                  service={service}
                  index={idx}
                  isDimmed={hoveredIdx !== null && hoveredIdx !== idx}
                  onHoverChange={(hovered) =>
                    setHoveredIdx(hovered ? idx : null)
                  }
                />
              </Reveal>
            ))}
          </div>

          <div
            ref={bottomRowRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 will-change-transform sm:gap-5 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
          >
            {bottomServices.map((service, idx) => {
              const globalIdx = idx + 3;
              return (
                <Reveal
                  key={service.id}
                  variant={SERVICE_VARIANTS[globalIdx % SERVICE_VARIANTS.length]}
                  delay={globalIdx * 75}
                  duration={680}
                  className="w-[82vw] max-w-[340px] shrink-0 snap-start sm:w-[320px] lg:w-auto lg:max-w-none"
                >
                  <ServiceCard
                    service={service}
                    index={globalIdx}
                    isDimmed={hoveredIdx !== null && hoveredIdx !== globalIdx}
                    onHoverChange={(hovered) =>
                      setHoveredIdx(hovered ? globalIdx : null)
                    }
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
