"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Play, Zap } from "lucide-react";

const ROTATING_WORDS = [
  "answers anything.",
  "writes production code.",
  "speaks many languages.",
  "is built by Abbas Hussain.",
  "ships ideas faster.",
];

export function Hero() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    const full = ROTATING_WORDS[idx];
    let delay: number;
    let next: { text?: string; phase?: "typing" | "pausing" | "deleting"; idx?: number };

    if (phase === "typing") {
      if (text === full) {
        delay = 1800;
        next = { phase: "deleting" };
      } else {
        delay = 75;
        next = { text: full.slice(0, text.length + 1) };
      }
    } else if (phase === "deleting") {
      if (text === "") {
        next = { phase: "typing", idx: (idx + 1) % ROTATING_WORDS.length };
        delay = 0;
      } else {
        delay = 35;
        next = { text: full.slice(0, text.length - 1) };
      }
    } else {
      delay = 1800;
      next = { phase: "deleting" };
    }

    const t = setTimeout(() => {
      if (next.text !== undefined) setText(next.text);
      if (next.phase !== undefined) setPhase(next.phase);
      if (next.idx !== undefined) setIdx(next.idx);
    }, delay);
    return () => clearTimeout(t);
  }, [text, phase, idx]);

  return (
    <section className="relative flex min-h-screen items-center justify-center px-4 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.20_195/0.25)] bg-[oklch(0.10_0.01_240/0.6)] px-4 py-1.5 text-xs font-medium text-[oklch(0.82_0.20_195)] backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[oklch(0.82_0.20_195)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[oklch(0.82_0.20_195)]" />
          </span>
          Powered by GLM-5.2 via OpenRouter
        </div>

        {/* Headline */}
        <h1 className="mb-6 text-balance text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="block">Meet Abbas AI.</span>
          <span className="block">
            It <span className="gradient-text">{text}</span>
            <span className="typing-cursor" />
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mb-10 max-w-2xl text-balance text-base text-[oklch(0.70_0.02_240)] sm:text-lg md:text-xl">
          A real AI chatbot built by Abbas Hussain, powered by GLM-5.2 via OpenRouter.
          Free account, real-time streaming chat, multi-conversation history — wrapped in a
          carbon-black cyberpunk interface. Ask anything, in any language.
        </p>

        {/* CTAs */}
        <div className="mb-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="/chat"
            className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] px-7 py-3.5 text-base font-semibold text-[oklch(0.05_0.005_240)] shadow-[0_0_30px_oklch(0.82_0.20_195/0.5)] transition-all hover:shadow-[0_0_50px_oklch(0.82_0.20_195/0.8)] sm:w-auto"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Zap className="h-5 w-5" fill="currentColor" />
              Launch Chat Workspace
            </span>
            <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-full" />
          </a>
          <a
            href="#demo"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[oklch(0.82_0.20_195/0.25)] bg-[oklch(0.10_0.01_240/0.6)] px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-[oklch(0.82_0.20_195/0.6)] hover:bg-[oklch(0.15_0.02_240/0.8)] sm:w-auto"
          >
            <Play className="h-4 w-4" fill="currentColor" />
            Try Live Demo
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Stats row — honest, factual values */}
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "AI Model", value: "GLM-5.2" },
            { label: "Sign Up", value: "Free" },
            { label: "Chat History", value: "Saved" },
            { label: "Built By", value: "Abbas H." },
          ].map((stat) => (
            <div
              key={stat.label}
              className="neon-border-hover glass-dark rounded-xl p-4"
            >
              <div className="text-2xl font-bold neon-text-soft sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-[oklch(0.55_0.02_240)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
