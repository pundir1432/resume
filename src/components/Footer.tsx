"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-zinc-950/70 pt-10 pb-24 backdrop-blur-md sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="m-0 font-display text-sm font-semibold text-white">
            {PROFILE.name}
          </p>
          <p className="m-0 mt-1 text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with Next.js
            &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
          <a href="#about" className="hover:text-lime-300 no-underline">
            About
          </a>
          <a href="#projects" className="hover:text-lime-300 no-underline">
            Projects
          </a>
          <a href="#contact" className="hover:text-lime-300 no-underline">
            Contact
          </a>
          <Link href="/demo" className="hover:text-lime-300 no-underline">
            21st.dev Lab
          </Link>
          <a
            href="#home"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-lime-400/40 hover:text-lime-300"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
