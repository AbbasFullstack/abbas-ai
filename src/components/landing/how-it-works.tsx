"use client";

import { MessageSquare, Cpu, Sparkles, Rocket } from "lucide-react";
import { useInView } from "./use-in-view";

const STEPS = [
  {
    num: "01",
    icon: <MessageSquare className="h-6 w-6" />,
    title: "Sign Up Free",
    desc: "Create your free account with just an email and password. No credit card, no trial limit — your account is permanently free. Already signed up? Just sign in and you'll land directly in the chat workspace.",
  },
  {
    num: "02",
    icon: <Cpu className="h-6 w-6" />,
    title: "Start a New Chat",
    desc: "Click \"New Chat\" in the sidebar. Type any question — code, translations, explanations, ideas, or just chat. Abbas AI streams the response back token-by-token in real time, powered by GLM-5.2.",
  },
  {
    num: "03",
    icon: <Sparkles className="h-6 w-6" />,
    title: "Get a Real AI Response",
    desc: "Responses include full markdown formatting, syntax-highlighted code blocks, and copy buttons for easy reuse. Ask follow-ups and Abbas AI remembers the full conversation context.",
  },
  {
    num: "04",
    icon: <Rocket className="h-6 w-6" />,
    title: "Saved Automatically",
    desc: "Every conversation is saved to your account instantly. Rename, delete, or start new chats from the sidebar — they're all there when you sign in next time, from any device.",
  },
];

export function HowItWorks() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="how" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div
          ref={ref}
          className="mx-auto mb-20 max-w-3xl text-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.20_195/0.25)] bg-[oklch(0.10_0.01_240/0.6)] px-3 py-1 text-xs font-medium text-[oklch(0.82_0.20_195)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.82_0.20_195)]" />
            PIPELINE
          </div>
          <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            From prompt to deploy in{" "}
            <span className="gradient-text">four steps.</span>
          </h2>
          <p className="mt-5 text-balance text-base text-[oklch(0.65_0.02_240)] sm:text-lg">
            Every interaction with Abbas AI flows through the same battle-tested neural pipeline.
            Here&apos;s exactly what happens behind the scenes.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line on desktop */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[oklch(0.82_0.20_195/0.4)] to-transparent lg:block" />

          <div className="space-y-12 lg:space-y-24">
            {STEPS.map((step, i) => (
              <Step key={step.num} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  step,
  index,
}: {
  step: { num: string; icon: React.ReactNode; title: string; desc: string };
  index: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-16"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s ease ${index * 0.1}s`,
      }}
    >
      {/* Connector dot on desktop */}
      <div className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 lg:block">
        <span className="absolute inset-0 animate-ping rounded-full bg-[oklch(0.82_0.20_195)] opacity-40" />
        <span className="relative inline-flex h-4 w-4 items-center justify-center rounded-full bg-[oklch(0.82_0.20_195)] shadow-[0_0_15px_oklch(0.82_0.20_195/0.7)]" />
      </div>

      {/* Content card */}
      <div className={isLeft ? "lg:order-1 lg:text-right" : "lg:order-2"}>
        <div className="group relative overflow-hidden rounded-2xl border border-[oklch(0.82_0.20_195/0.15)] bg-gradient-to-br from-[oklch(0.12_0.008_240/0.8)] to-[oklch(0.08_0.005_240/0.9)] p-6 backdrop-blur-sm transition-all duration-300 hover:border-[oklch(0.82_0.20_195/0.5)] hover:shadow-[0_0_40px_oklch(0.82_0.20_195/0.15)] sm:p-8">
          <div className="flex items-start gap-5 sm:gap-6">
            <div
              className={`flex items-center gap-4 ${
                isLeft ? "lg:flex-row-reverse lg:flex-1" : ""
              }`}
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.20_0.05_200/0.6)] to-[oklch(0.12_0.02_240/0.6)] text-[oklch(0.82_0.20_195)] shadow-[inset_0_0_15px_oklch(0.82_0.20_195/0.15)] ring-1 ring-[oklch(0.82_0.20_195/0.2)] transition-all duration-300 group-hover:shadow-[0_0_25px_oklch(0.82_0.20_195/0.5),inset_0_0_15px_oklch(0.82_0.20_195/0.25)]">
                {step.icon}
              </div>
              <div className="text-5xl font-bold text-[oklch(0.20_0.05_200/0.4)] sm:text-6xl">
                {step.num}
              </div>
            </div>
          </div>

          <h3 className="mt-5 text-2xl font-bold text-white sm:text-3xl">{step.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[oklch(0.65_0.02_240)] sm:text-base">
            {step.desc}
          </p>
        </div>
      </div>

      {/* Spacer on opposite side for desktop */}
      <div className={isLeft ? "lg:order-2" : "lg:order-1"} />
    </div>
  );
}
