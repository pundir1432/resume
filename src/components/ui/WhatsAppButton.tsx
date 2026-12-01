"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function WhatsAppButton() {
  return (
    <a
      href={PROFILE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-zinc-950/90 p-2.5 text-xs font-semibold text-white shadow-[0_14px_38px_-10px_rgba(16,185,129,0.55)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-lime-400/60 hover:bg-zinc-900 hover:shadow-[0_18px_42px_-10px_rgba(158,255,31,0.55)] no-underline sm:right-6 sm:bottom-6 sm:gap-2.5 sm:px-4 sm:py-3"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 transition-colors group-hover:bg-lime-400/20 group-hover:text-lime-300">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-ping rounded-full bg-emerald-400/30 [animation-duration:2.6s]"
        />
        <MessageCircle className="relative h-4 w-4" />
      </span>
      <span className="hidden sm:inline font-display tracking-tight">
        WhatsApp
      </span>
    </a>
  );
}

export default WhatsAppButton;
