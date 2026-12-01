"use client";

import * as React from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import MagneticHireButton from "@/components/MagneticHireButton";

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string>("home");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const progressRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        const docH =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  React.useEffect(() => {
    const ids = ["home", ...NAV_LINKS.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className={cn(
          "relative mx-auto max-w-6xl overflow-visible rounded-2xl border transition-all duration-300",
          scrolled
            ? "border-lime-400/20 bg-zinc-950/85 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.95)] backdrop-blur-xl"
            : "border-white/[0.08] bg-zinc-950/50 backdrop-blur-md"
        )}
      >
        <div className="flex h-14 items-center justify-between px-4 sm:h-16 sm:px-6">
          <a
            href="#home"
            onClick={(e) => scrollTo(e, "home")}
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white no-underline"
          >
            <span className="relative h-8 w-8 overflow-hidden rounded-full border border-lime-400/35 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={PROFILE.logoUrl}
                alt={PROFILE.name}
                width={32}
                height={32}
                priority
                className="h-full w-full object-cover"
              />
            </span>
            <span className="font-display text-[15px] tracking-tight text-white">
              {PROFILE.name}
            </span>
            <span className="hidden rounded-full border border-lime-400/30 bg-lime-400/10 px-2 py-0.5 font-mono text-[10px] text-lime-300 sm:inline-block">
              {PROFILE.shortName}
            </span>
          </a>

          <ul className="m-0 hidden list-none items-center gap-1 p-0 md:flex">
            {NAV_LINKS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollTo(e, item.id)}
                    className={cn(
                      "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 no-underline",
                      active
                        ? "text-lime-300"
                        : "text-zinc-400 hover:text-zinc-100"
                    )}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-lime-400/25 bg-lime-400/[0.08]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <MagneticHireButton
              href="#contact"
              label="Hire Me"
              onClick={(e) => scrollTo(e, "contact")}
              className="hidden md:inline-flex"
            />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/[0.1] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <div
          className={cn(
            "grid transition-all duration-300 ease-out md:hidden",
            mobileOpen
              ? "grid-rows-[1fr] border-t border-white/10 opacity-100"
              : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <ul className="m-0 flex list-none flex-col gap-1 p-3">
              {NAV_LINKS.map((item) => {
                const active = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => scrollTo(e, item.id)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors no-underline",
                        active
                          ? "bg-lime-400/10 text-lime-300"
                          : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                      )}
                    >
                      {item.label}
                      {active && (
                        <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
                      )}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={(e) => scrollTo(e, "contact")}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-lime-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-lime-300 no-underline"
                >
                  Hire Me
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div
            ref={progressRef}
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[1.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-lime-400 via-green-400 to-emerald-400 opacity-85"
          />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
