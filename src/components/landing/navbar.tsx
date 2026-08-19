"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, LogOut } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#demo", label: "Live Demo" },
  { href: "#how", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { data: session, status } = useSession();
  const isLogged = status === "authenticated" && !!session?.user;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[oklch(0.82_0.20_195/0.15)] bg-[oklch(0.05_0.005_240/0.85)] backdrop-blur-xl"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.55_0.20_240)] shadow-[0_0_20px_oklch(0.82_0.20_195/0.5)] transition-transform duration-300 group-hover:scale-110">
            <Sparkles className="h-5 w-5 text-[oklch(0.05_0.005_240)]" strokeWidth={2.5} />
            <span className="absolute inset-0 rounded-lg ring-1 ring-inset ring-white/20" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-white">
              Abbas<span className="neon-text-soft"> AI</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[oklch(0.55_0.10_200)]">
              By Abbas Hussain
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-sm font-medium text-[oklch(0.75_0.02_240)] transition-colors hover:text-[oklch(0.95_0.05_200)]"
            >
              {link.label}
              <span className="absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-[oklch(0.82_0.20_195)] to-transparent transition-transform duration-300 hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden items-center gap-3 md:flex">
          {isLogged ? (
            <>
              <Link
                href="/chat"
                className="text-sm font-medium text-[oklch(0.75_0.02_240)] transition-colors hover:text-white"
              >
                {session?.user?.name?.split(" ")[0] || "Dashboard"}
              </Link>
              <Link
                href="/chat"
                className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-[oklch(0.78_0.20_200)] to-[oklch(0.65_0.20_230)] px-5 py-2 text-sm font-semibold text-[oklch(0.05_0.005_240)] shadow-[0_0_20px_oklch(0.82_0.20_195/0.4)] transition-all hover:shadow-[0_0_30px_oklch(0.82_0.20_195/0.7)]"
              >
                <span className="relative z-10">Open Chat</span>
                <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-full" />
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-md p-2 text-[oklch(0.65_0.02_240)] transition-colors hover:bg-[oklch(0.15_0.01_240)] hover:text-[oklch(0.85_0.10_25)]"
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-[oklch(0.75_0.02_240)] transition-colors hover:text-white"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-[oklch(0.78_0.20_200)] to-[oklch(0.65_0.20_230)] px-5 py-2 text-sm font-semibold text-[oklch(0.05_0.005_240)] shadow-[0_0_20px_oklch(0.82_0.20_195/0.4)] transition-all hover:shadow-[0_0_30px_oklch(0.82_0.20_195/0.7)]"
              >
                <span className="relative z-10">Sign Up Free</span>
                <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-full" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-[oklch(0.82_0.20_195/0.15)] bg-[oklch(0.05_0.005_240/0.95)] backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-4 py-3 text-sm font-medium text-[oklch(0.75_0.02_240)] hover:bg-[oklch(0.15_0.01_240)] hover:text-[oklch(0.95_0.05_200)]"
              >
                {link.label}
              </a>
            ))}
            {isLogged ? (
              <>
                <Link
                  href="/chat"
                  onClick={() => setOpen(false)}
                  className="mt-2 rounded-lg bg-gradient-to-r from-[oklch(0.78_0.20_200)] to-[oklch(0.65_0.20_230)] px-4 py-3 text-center text-sm font-semibold text-[oklch(0.05_0.005_240)]"
                >
                  Open Chat
                </Link>
                <button
                  onClick={() => {
                    setOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="rounded-lg border border-[oklch(0.82_0.20_195/0.2)] px-4 py-3 text-center text-sm font-semibold text-[oklch(0.75_0.02_240)]"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="mt-2 rounded-lg border border-[oklch(0.82_0.20_195/0.2)] px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="rounded-lg bg-gradient-to-r from-[oklch(0.78_0.20_200)] to-[oklch(0.65_0.20_230)] px-4 py-3 text-center text-sm font-semibold text-[oklch(0.05_0.005_240)]"
                >
                  Sign Up Free
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
