"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles, Mail, Lock, User, Loader2, ArrowRight } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Signup failed");
        setLoading(false);
        return;
      }

      // Auto sign-in after signup
      const sign = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl: "/chat",
      });
      if (!sign || sign.error) {
        setError("Account created. Please sign in.");
        setLoading(false);
        router.push("/login");
        return;
      }
      router.push("/chat");
      router.refresh();
    } catch {
      setError("Network error. Try again.");
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute -top-32 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,oklch(0.78_0.20_200/0.25),transparent_70%)] blur-3xl" />
      </div>

      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.55_0.20_240)] shadow-[0_0_25px_oklch(0.82_0.20_195/0.5)]">
              <Sparkles className="h-6 w-6 text-[oklch(0.05_0.005_240)]" strokeWidth={2.5} />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-bold tracking-tight text-white">
                Abbas<span className="neon-text-soft"> AI</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[oklch(0.55_0.10_200)]">
                Neural Engine
              </span>
            </div>
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[oklch(0.82_0.20_195/0.2)] bg-[oklch(0.06_0.005_240/0.85)] p-8 shadow-[0_0_60px_oklch(0.82_0.20_195/0.12)] backdrop-blur-xl">
          <h1 className="text-2xl font-bold text-white">Create your account</h1>
          <p className="mt-1 text-sm text-[oklch(0.65_0.02_240)]">
            Free forever. No credit card required.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[oklch(0.65_0.02_240)]">
                Name (optional)
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[oklch(0.45_0.02_240)]" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-[oklch(0.82_0.20_195/0.2)] bg-[oklch(0.10_0.01_240/0.6)] py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-[oklch(0.45_0.02_240)] focus:border-[oklch(0.82_0.20_195/0.6)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.82_0.20_195/0.4)]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[oklch(0.65_0.02_240)]">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[oklch(0.45_0.02_240)]" />
                <input
                  type="email"
                  required
                  autoFocus
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[oklch(0.82_0.20_195/0.2)] bg-[oklch(0.10_0.01_240/0.6)] py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-[oklch(0.45_0.02_240)] focus:border-[oklch(0.82_0.20_195/0.6)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.82_0.20_195/0.4)]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[oklch(0.65_0.02_240)]">
                Password <span className="text-[oklch(0.45_0.02_240)]">(min 6 chars)</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[oklch(0.45_0.02_240)]" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-[oklch(0.82_0.20_195/0.2)] bg-[oklch(0.10_0.01_240/0.6)] py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-[oklch(0.45_0.02_240)] focus:border-[oklch(0.82_0.20_195/0.6)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.82_0.20_195/0.4)]"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-lg border border-[oklch(0.65_0.20_25/0.4)] bg-[oklch(0.30_0.10_25/0.15)] px-3 py-2 text-xs text-[oklch(0.85_0.10_25)]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] px-4 py-3 text-sm font-semibold text-[oklch(0.05_0.005_240)] shadow-[0_0_25px_oklch(0.82_0.20_195/0.4)] transition-all hover:shadow-[0_0_40px_oklch(0.82_0.20_195/0.7)] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  Create Account
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[oklch(0.55_0.02_240)]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-[oklch(0.82_0.20_195)] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        <p className="mt-4 text-center text-xs text-[oklch(0.45_0.02_240)]">
          Built by{" "}
          <span className="font-medium text-[oklch(0.65_0.02_240)]">Abbas Hussain</span>
        </p>
      </div>
    </div>
  );
}
