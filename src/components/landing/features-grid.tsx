"use client";

import { useRef, type ReactNode } from "react";
import {
  Brain,
  Code2,
  Languages,
  Zap,
  ShieldCheck,
  Clock,
  Database,
  Sparkles,
} from "lucide-react";
import { useInView } from "./use-in-view";

type Feature = {
  icon: ReactNode;
  title: string;
  desc: string;
  tag: string;
};

const FEATURES: Feature[] = [
  {
    icon: <Brain className="h-6 w-6" />,
    title: "Real AI Conversations",
    desc: "Powered by GLM-5.2 via OpenRouter. Ask anything — code, explanations, translations, ideas — and get streamed, real-time responses. No canned replies, no scripted answers.",
    tag: "GLM-5.2",
  },
  {
    icon: <Code2 className="h-6 w-6" />,
    title: "Code Generation",
    desc: "Write, debug, and refactor code in Python, JavaScript, TypeScript, Go, Rust, and 40+ other languages. Responses include syntax-highlighted code blocks with copy buttons.",
    tag: "40+ langs",
  },
  {
    icon: <Languages className="h-6 w-6" />,
    title: "Multilingual",
    desc: "Ask in English, Urdu, Hindi, Arabic, or any language you prefer — Abbas AI detects and replies in the same language you used.",
    tag: "Multi-language",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Live Streaming",
    desc: "Responses stream token-by-token, just like ChatGPT. Stop a response mid-generation, then regenerate it with one click if you want a different answer.",
    tag: "Streaming",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Account Security",
    desc: "Email + password authentication with bcrypt hashing. Your conversations are private to your account — only you can see and manage your chat history.",
    tag: "Auth-protected",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Persistent History",
    desc: "Every conversation is saved to your account automatically. Sign in from any device and continue where you left off. Rename, delete, or start new chats anytime.",
    tag: "Saved forever",
  },
  {
    icon: <Database className="h-6 w-6" />,
    title: "Multiple Chats",
    desc: "ChatGPT-style sidebar with all your conversations. Each chat has an auto-generated title based on your first message, so finding old chats is effortless.",
    tag: "Multi-conversation",
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "Trained Identity",
    desc: "Abbas AI knows who built it. Ask \"Who created you?\" and it will proudly tell you — Abbas Hussain, full-stack developer and creator of this platform.",
    tag: "Trained AI",
  },
];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * -6;
    const ry = ((x - cx) / cx) * 6;
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(8px)`;
    el.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
    el.style.setProperty("--my", `${(y / rect.height) * 100}%`);
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
  };

  return (
    <div
      ref={ref}
      className="opacity-0"
      style={{
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.6s ease ${index * 0.06}s, transform 0.6s ease ${index * 0.06}s`,
        ...(inView ? { opacity: 1 } : {}),
      }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transition: "transform 0.15s ease-out",
          transformStyle: "preserve-3d",
        }}
        className="group relative h-full overflow-hidden rounded-2xl border border-[oklch(0.82_0.20_195/0.12)] bg-gradient-to-b from-[oklch(0.12_0.008_240/0.8)] to-[oklch(0.08_0.005_240/0.9)] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[oklch(0.82_0.20_195/0.5)]"
      >
        {/* Mouse-follow glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle 200px at var(--mx, 50%) var(--my, 50%), oklch(0.82 0.20 195 / 0.18), transparent 60%)",
          }}
        />
        {/* Scanline */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px beam-flow opacity-0 group-hover:opacity-100" />

        <div className="relative">
          {/* Icon */}
          <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.20_0.05_200/0.6)] to-[oklch(0.12_0.02_240/0.6)] text-[oklch(0.82_0.20_195)] shadow-[inset_0_0_15px_oklch(0.82_0.20_195/0.15)] ring-1 ring-[oklch(0.82_0.20_195/0.2)] transition-all duration-300 group-hover:shadow-[0_0_25px_oklch(0.82_0.20_195/0.5),inset_0_0_15px_oklch(0.82_0.20_195/0.25)]">
            {feature.icon}
          </div>

          {/* Tag */}
          <div className="mb-3 inline-block rounded-md border border-[oklch(0.82_0.20_195/0.2)] bg-[oklch(0.82_0.20_195/0.05)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[oklch(0.82_0.20_195)]">
            {feature.tag}
          </div>

          {/* Title */}
          <h3 className="mb-2 text-xl font-bold text-white">{feature.title}</h3>

          {/* Desc */}
          <p className="text-sm leading-relaxed text-[oklch(0.65_0.02_240)]">
            {feature.desc}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FeaturesGrid() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="features" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div
          ref={ref}
          className="mx-auto mb-16 max-w-3xl text-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.20_195/0.25)] bg-[oklch(0.10_0.01_240/0.6)] px-3 py-1 text-xs font-medium text-[oklch(0.82_0.20_195)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.82_0.20_195)]" />
            CORE CAPABILITIES
          </div>
          <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Every feature engineered for{" "}
            <span className="gradient-text">serious work.</span>
          </h2>
          <p className="mt-5 text-balance text-base text-[oklch(0.65_0.02_240)] sm:text-lg">
            Abbas AI isn&apos;t a toy chatbot. It&apos;s a complete neural workspace with
            production-grade reasoning, security, and speed baked into every layer.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
