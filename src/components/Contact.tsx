"use client";

import * as React from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Send,
  Linkedin,
  Instagram,
  Facebook,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDivider from "@/components/ui/SectionDivider";
import Reveal from "@/components/motion/Reveal";
import MaskReveal from "@/components/motion/MaskReveal";
import ScrollParallax from "@/components/motion/ScrollParallax";
import SpotlightCard from "@/components/motion/SpotlightCard";
import ActionButton from "@/components/ui/ActionButton";
import MagneticHireButton from "@/components/MagneticHireButton";
import SectionModal from "@/components/SectionModal";
import Comments from "@/components/Comments";
import TeamScoreGame from "@/components/TeamScoreGame";

const schema = yup.object().shape({
  name: yup
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters")
    .required("Name is required"),
  email: yup
    .string()
    .trim()
    .email("Invalid email")
    .max(160, "Email must be under 160 characters")
    .required("Email is required"),
  message: yup
    .string()
    .trim()
    .min(5, "Message must be at least 5 characters")
    .max(2000, "Message must be under 2000 characters")
    .required("Message is required"),
});

type ContactFormValues = yup.InferType<typeof schema>;

const RATE_LIMIT_KEY = "p7p_contact_submissions_v1";
const COOLDOWN_MS = 30_000;
const WINDOW_MS = 10 * 60_000;
const MAX_SUBMISSIONS_PER_WINDOW = 3;

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  LinkedIn: <Linkedin className="h-4 w-4" />,
  Instagram: <Instagram className="h-4 w-4" />,
  Facebook: <Facebook className="h-4 w-4" />,
};

export function Contact() {
  const honeypotRef = React.useRef<HTMLInputElement>(null);
  const [open, setOpen] = React.useState(false);
  const [submittedData, setSubmittedData] =
    React.useState<ContactFormValues | null>(null);
  const [submitError, setSubmitError] = React.useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: yupResolver(schema),
  });

  const checkRateLimit = (): string | null => {
    if (typeof window === "undefined") return null;
    try {
      const now = Date.now();
      const raw = window.localStorage.getItem(RATE_LIMIT_KEY);
      const timestamps: number[] = raw
        ? (JSON.parse(raw) as number[]).filter((t) => now - t < WINDOW_MS)
        : [];

      const last = timestamps[timestamps.length - 1];
      if (last && now - last < COOLDOWN_MS) {
        const waitSec = Math.ceil((COOLDOWN_MS - (now - last)) / 1000);
        return `Please wait ${waitSec}s before sending another message.`;
      }
      if (timestamps.length >= MAX_SUBMISSIONS_PER_WINDOW) {
        return "Too many messages sent recently. Please try again in a few minutes.";
      }
      return null;
    } catch {
      return null;
    }
  };

  const recordSubmissionTime = () => {
    if (typeof window === "undefined") return;
    try {
      const now = Date.now();
      const raw = window.localStorage.getItem(RATE_LIMIT_KEY);
      const timestamps: number[] = raw
        ? (JSON.parse(raw) as number[]).filter((t) => now - t < WINDOW_MS)
        : [];
      timestamps.push(now);
      window.localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(timestamps));
    } catch {
      // Ignore storage failures
    }
  };

  const onSubmit = async (formValues: ContactFormValues) => {
    setSubmitError("");

    // Honeypot anti-spam trap (hidden field bots fill automatically)
    if (honeypotRef.current?.value) {
      setSubmitError("Unable to verify submission. Please try again.");
      return;
    }

    const rateError = checkRateLimit();
    if (rateError) {
      setSubmitError(rateError);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formValues.name,
          email: formValues.email,
          message: formValues.message,
          company_website: honeypotRef.current?.value || "",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data?.success) {
        recordSubmissionTime();
        setSubmittedData(formValues);
        setOpen(true);
        reset();
      } else {
        setSubmitError(
          data?.error || "Failed to send message. Please try again."
        );
      }
    } catch {
      setSubmitError("Connection error. Please check your internet and try again.");
    }
  };

  return (
    <section id="contact" className="relative py-14 sm:py-24 lg:py-28">
      <SectionDivider className="mx-auto mb-12 sm:mb-16 lg:mb-20 max-w-6xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          chapter="07"
          eyebrow="Contact"
          title="LET'S BUILD SOMETHING"
          highlightWords={["SOMETHING"]}
          description="Reach out for React.js / Next.js development roles, web application projects, or collaborations."
        />

        {/* Large Cinematic CTA Stage with Magnetic Interaction */}
        <Reveal variant="zoom-blur" delay={60} duration={780} className="mb-8">
          <SpotlightCard
            spotlightColor="rgba(158, 255, 31, 0.16)"
            className="relative overflow-hidden border-lime-400/20 bg-gradient-to-br from-zinc-950/95 via-zinc-950/90 to-lime-950/20 p-5 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full opacity-35 blur-[95px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(158,255,31,0.45) 0%, transparent 72%)",
              }}
            />

            <div className="relative z-10 flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-lime-400/25 bg-lime-400/10 px-3 py-1 font-mono text-[11px] text-lime-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-lime-400 shadow-[0_0_8px_rgba(158,255,31,0.95)]" />
                  Based in {PROFILE.location}
                </div>

                <h3 className="m-0 mt-4 font-poster text-[34px] leading-[0.98] tracking-wide text-white sm:text-5xl lg:text-6xl">
                  HAVE AN IDEA OR ROLE?{" "}
                  <span className="lime-text-sheen">LET&apos;S SHIP IT.</span>
                </h3>

                <p className="m-0 mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Open to React.js, Next.js, real-time WebSocket, and full-stack
                  web application projects.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticHireButton
                  href="#contact-name"
                  label="Start a Conversation"
                  className="w-full justify-center px-6 py-3.5 text-sm shadow-[0_0_28px_-6px_rgba(158,255,31,0.55)] sm:w-auto"
                  onClick={(e) => {
                    e.preventDefault();
                    const input = document.getElementById("contact-name");
                    input?.scrollIntoView({ behavior: "smooth", block: "center" });
                    window.setTimeout(() => input?.focus(), 420);
                  }}
                />
                <ActionButton
                  href={`mailto:${PROFILE.email}`}
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <Mail className="h-4 w-4 text-lime-300" />
                  Email Directly
                </ActionButton>
                <ActionButton
                  href={PROFILE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-300" />
                  WhatsApp
                </ActionButton>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <MaskReveal direction="left" delay={80} duration={800}>
              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <div className="group relative flex h-14 w-14 shrink-0 items-end justify-center overflow-hidden rounded-2xl border border-lime-400/25 bg-[radial-gradient(circle_at_50%_35%,rgba(163,230,53,0.22),rgba(5,7,6,0.95)_80%)] shadow-[0_0_24px_-6px_rgba(163,230,53,0.35)]">
                    <Image
                      src={PROFILE.contactCutoutUrl}
                      alt={PROFILE.name}
                      width={900}
                      height={1525}
                      loading="eager"
                      className="h-[110%] w-auto object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <h3 className="m-0 font-display text-lg font-bold text-white">
                      Direct Contact
                    </h3>
                    <p className="m-0 mt-0.5 text-xs text-zinc-400">
                      Use my real email, phone, or LinkedIn below.
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-zinc-200 transition-colors hover:border-lime-400/35 hover:bg-white/[0.05] no-underline"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime-400/10 text-lime-300">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="m-0 text-xs text-zinc-500">Email</p>
                      <p className="m-0 truncate text-sm font-medium text-white">
                        {PROFILE.email}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime-300" />
                  </a>

                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-zinc-200 transition-colors hover:border-lime-400/35 hover:bg-white/[0.05] no-underline"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="m-0 text-xs text-zinc-500">Phone</p>
                      <p className="m-0 text-sm font-medium text-white">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={PROFILE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-zinc-200 transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/[0.06] no-underline"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="m-0 text-xs text-zinc-500">WhatsApp</p>
                      <p className="m-0 text-sm font-medium text-white">
                        +91 {PROFILE.phone}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300" />
                  </a>

                  <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime-400/10 text-lime-300">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="m-0 text-xs text-zinc-500">Location</p>
                      <p className="m-0 text-sm font-medium text-white">
                        {PROFILE.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <p className="m-0 mb-3 text-xs font-medium tracking-wider text-zinc-500 uppercase">
                    Social Profiles
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {PROFILE.socials.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-all hover:border-lime-400/40 hover:bg-lime-400/10 hover:text-lime-300 no-underline"
                      >
                        {SOCIAL_ICONS[social.name]}
                        {social.name}
                      </a>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </MaskReveal>

            <Reveal variant="zoom-blur" delay={180} duration={700}>
              <Comments />
            </Reveal>
          </div>

          <ScrollParallax speed={-0.025} className="lg:col-span-7">
            <Reveal variant="flip-up" delay={120} duration={750}>
            <SpotlightCard className="h-full p-6 sm:p-8">
              <h3 className="m-0 font-display text-xl font-bold text-white">
                Send a Message
              </h3>
              <p className="m-0 mt-1.5 text-sm text-zinc-400">
                Fill out the form below to start a conversation.
              </p>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-6 space-y-5"
                noValidate
              >
                <input
                  ref={honeypotRef}
                  type="text"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-0 w-0 overflow-hidden opacity-0"
                />
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-lime-400/60 focus:bg-white/[0.05]"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="m-0 mt-1.5 text-xs text-rose-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    className="h-12 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-lime-400/60 focus:bg-white/[0.05]"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="m-0 mt-1.5 text-xs text-rose-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-lime-400/60 focus:bg-white/[0.05]"
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="m-0 mt-1.5 text-xs text-rose-400">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p className="m-0 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
                    {submitError}
                  </p>
                )}

                <div className="pt-2">
                  <ActionButton
                    type="submit"
                    disabled={isSubmitting}
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    {isSubmitting ? "Sending..." : "Let's Build Something"}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </ActionButton>
                </div>
              </form>

              <SectionModal
                open={open}
                handleClose={() => setOpen(false)}
                data={submittedData}
              />
            </SpotlightCard>
            </Reveal>
          </ScrollParallax>
        </div>

        <Reveal variant="fade-up" delay={140} duration={700}>
          <TeamScoreGame />
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
