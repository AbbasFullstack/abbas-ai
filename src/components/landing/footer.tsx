"use client";

import { Sparkles, Github, Twitter, Linkedin, Mail } from "lucide-react";

const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Live Demo", href: "#demo" },
      { label: "How It Works", href: "#how" },
      { label: "Pricing", href: "#" },
      { label: "API Docs", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press Kit", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "Developer Portal", href: "#" },
      { label: "Community", href: "#" },
      { label: "Status Page", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Acceptable Use", href: "#" },
      { label: "GDPR", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[oklch(0.82_0.20_195/0.15)] bg-[oklch(0.04_0.005_240/0.8)] backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.55_0.20_240)] shadow-[0_0_20px_oklch(0.82_0.20_195/0.5)]">
                <Sparkles className="h-5 w-5 text-[oklch(0.05_0.005_240)]" strokeWidth={2.5} />
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight text-white">
                  Abbas<span className="neon-text-soft"> AI</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[oklch(0.55_0.10_200)]">
                  Neural Engine
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[oklch(0.55_0.02_240)]">
              Next-generation AI chatbot platform with carbon-black cyberpunk interface. Built for
              builders, writers, and thinkers.
            </p>

            {/* Social */}
            <div className="mt-5 flex items-center gap-2">
              {[
                { Icon: Github, label: "GitHub" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Mail, label: "Email" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[oklch(0.82_0.20_195/0.15)] bg-[oklch(0.10_0.01_240/0.6)] text-[oklch(0.65_0.02_240)] transition-all hover:border-[oklch(0.82_0.20_195/0.5)] hover:text-[oklch(0.82_0.20_195)] hover:shadow-[0_0_15px_oklch(0.82_0.20_195/0.3)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[oklch(0.82_0.20_195)]">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[oklch(0.55_0.02_240)] transition-colors hover:text-[oklch(0.92_0.05_200)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[oklch(0.82_0.20_195/0.1)] pt-6 sm:flex-row">
          <p className="text-xs text-[oklch(0.45_0.02_240)]">
            © {new Date().getFullYear()} Abbas AI. All rights reserved. Powered by Neural Engine v4.0.
          </p>
          <div className="flex items-center gap-2 text-xs text-[oklch(0.45_0.02_240)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[oklch(0.78_0.20_200)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[oklch(0.82_0.20_195)]" />
            </span>
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
