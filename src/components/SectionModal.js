'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, X } from 'lucide-react';
import ActionButton from '@/components/ui/ActionButton';
import { cn } from '@/lib/utils';

const SectionModal = ({ open, handleClose, data }) => {
  const [rendered, setRendered] = useState(open);
  const [backdropVisible, setBackdropVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (open) {
      setRendered(true);
      setClosing(false);
      setBackdropVisible(false);
      const id1 = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setBackdropVisible(true);
        });
      });
      return () => cancelAnimationFrame(id1);
    }

    if (rendered) {
      setClosing(true);
      setBackdropVisible(false);
      const timer = window.setTimeout(() => {
        setRendered(false);
        setClosing(false);
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [open, rendered]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, handleClose]);

  if (!rendered || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-[80] flex w-screen max-w-full items-center justify-center overflow-y-auto p-3 sm:p-4"
    >
      {/* Backdrop: smooth opacity & blur fade */}
      <div
        onClick={handleClose}
        className={cn(
          'fixed inset-0 bg-black/75 transition-[opacity,backdrop-filter] duration-300 ease-out',
          backdropVisible ? 'opacity-100 backdrop-blur-sm' : 'opacity-0 backdrop-blur-0'
        )}
      />

      {/* Modal Panel (exact design/colors/layout, mobile-safe width & wrap) */}
      <div
        className={cn(
          'relative z-10 my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-2xl border border-white/15 bg-zinc-950 p-4 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.9)] will-change-[transform,opacity,filter] sm:max-w-md sm:p-6',
          closing
            ? 'translate-y-[-20px] scale-[0.96] opacity-0 blur-[4px] transition-[transform,opacity,filter] duration-200 ease-in'
            : 'modal-drop-in'
        )}
      >
        <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5 sm:gap-4 sm:pb-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3
                id="contact-modal-title"
                className="m-0 font-display text-base font-bold text-white sm:text-lg"
              >
                Message Sent
              </h3>
              <p className="m-0 text-xs text-zinc-400">
                Thank you for reaching out
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5 text-sm text-zinc-300">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
            <p className="m-0 text-xs text-zinc-500">Name</p>
            <p className="m-0 mt-0.5 font-medium text-white break-words [overflow-wrap:anywhere]">
              {data?.name}
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
            <p className="m-0 text-xs text-zinc-500">Email</p>
            <p className="m-0 mt-0.5 font-medium text-white break-words [overflow-wrap:anywhere]">
              {data?.email}
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
            <p className="m-0 text-xs text-zinc-500">Message</p>
            <p className="m-0 mt-0.5 whitespace-pre-wrap text-zinc-200 break-words [overflow-wrap:anywhere]">
              {data?.message}
            </p>
          </div>
          <p className="m-0 pt-1 text-xs leading-relaxed text-zinc-400">
            Your message has been recorded. I&apos;ll reply to your email soon.
          </p>
        </div>

        <div className="mt-5 flex justify-end sm:mt-6">
          <ActionButton onClick={handleClose} variant="primary" size="sm">
            Done
          </ActionButton>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default SectionModal;
