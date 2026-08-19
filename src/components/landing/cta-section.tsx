"use client";

import { Sparkles, ArrowRight } from "lucide-react";
import { useInView } from "./use-in-view";

export function CTASection() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div
        ref={ref}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[oklch(0.82_0.20_195/0.25)] bg-gradient-to-br from-[oklch(0.10_0.01_240/0.9)] via-[oklch(0.08_0.005_240/0.9)] to-[oklch(0.12_0.02_240/0.9)] p-8 text-center backdrop-blur-sm sm:p-16"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(40px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        {/* Decorative glows */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,oklch(0.78_0.20_200/0.25),transparent_70%)] blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,oklch(0.55_0.20_280/0.20),transparent_70%)] blur-2xl" />

        <div className="relative">
          {/* Icon */}
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] text-[oklch(0.05_0.005_240)] shadow-[0_0_30px_oklch(0.82_0.20_195/0.5)] glow-pulse">
            <Sparkles className="h-8 w-8" strokeWidth={2.5} />
          </div>

          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Ready to plug into{" "}
            <span className="gradient-text">Abbas AI?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-balance text-base text-[oklch(0.65_0.02_240)] sm:text-lg">
            Join 2.4M+ builders, writers, and developers using Abbas AI daily. Start free, upgrade
            when you&apos;re ready. No credit card required.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#demo"
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] px-8 py-4 text-base font-semibold text-[oklch(0.05_0.005_240)] shadow-[0_0_30px_oklch(0.82_0.20_195/0.5)] transition-all hover:shadow-[0_0_50px_oklch(0.82_0.20_195/0.8)] sm:w-auto"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started — It&apos;s Free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-full" />
            </a>
            <a
              href="#features"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[oklch(0.82_0.20_195/0.25)] bg-[oklch(0.10_0.01_240/0.6)] px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-[oklch(0.82_0.20_195/0.6)] hover:bg-[oklch(0.15_0.02_240/0.8)] sm:w-auto"
            >
              Explore Features
            </a>
          </div>

          <p className="mt-6 text-xs text-[oklch(0.45_0.02_240)]">
            Free tier · No credit card · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
