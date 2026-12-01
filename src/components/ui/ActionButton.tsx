"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ActionButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  magnetic?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
  className?: string;
  ariaLabel?: string;
}

const SIZE_STYLES = {
  sm: "px-3.5 py-2 text-xs gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-6 py-3 text-sm sm:text-[15px] gap-2.5",
};

const VARIANT_STYLES = {
  primary:
    "bg-lime-400 text-zinc-950 font-semibold shadow-[0_0_0_1px_rgba(163,230,53,0.4),0_10px_30px_-10px_rgba(163,230,53,0.55)] hover:bg-lime-300 hover:shadow-[0_0_0_1px_rgba(190,242,100,0.6),0_14px_34px_-8px_rgba(163,230,53,0.75)]",
  secondary:
    "border border-white/15 bg-white/[0.04] text-zinc-100 font-medium backdrop-blur-md hover:border-lime-400/40 hover:bg-lime-400/[0.08] hover:text-white",
  ghost:
    "text-zinc-300 font-medium hover:text-white hover:bg-white/[0.06]",
};

export function ActionButton({
  children,
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  magnetic = true,
  onClick,
  className,
  ariaLabel,
}: ActionButtonProps) {
  const elRef = React.useRef<HTMLElement | null>(null);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!magnetic || disabled || e.pointerType === "touch") return;
    const el = elRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    const el = elRef.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  };

  const handlePointerDown = () => {
    const el = elRef.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  };

  const sharedClasses = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full transition-all duration-300 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer",
    SIZE_STYLES[size],
    VARIANT_STYLES[variant],
    className
  );

  const content = (
    <>
      {variant === "primary" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={sharedClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={sharedClasses}
    >
      {content}
    </button>
  );
}

export default ActionButton;
