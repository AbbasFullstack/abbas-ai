"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, User, Cpu, Paperclip, Mic } from "lucide-react";
import { useInView } from "./use-in-view";

type Msg = {
  role: "user" | "assistant";
  text: string;
};

const SUGGESTIONS = [
  "Write a Python function to detect prime numbers",
  "Explain quantum entanglement simply",
  "Translate 'I love AI' into Urdu, Arabic, Japanese",
  "Design a carbon-themed landing page",
];

// Mock AI response generator (frontend only)
const RESPONSES: Record<string, string> = {
  prime:
    "Here's a clean Python implementation:\n\n```python\ndef is_prime(n: int) -> bool:\n    if n < 2:\n        return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n```\n\nTime complexity: O(√n). Want me to add Miller-Rabin for large numbers?",
  quantum:
    "Imagine two coins that always land on the same side, no matter how far apart they are. Quantum entanglement is like that, but with particles — measuring one instantly determines the state of the other, even across galaxies. Einstein called it 'spooky action at a distance.'",
  translate:
    "Here are the translations:\n\n• Urdu: میں اے آئی سے محبت کرتا ہوں\n• Arabic: أنا أحب الذكاء الاصطناعي\n• Japanese: AIが大好きです\n\nNeed pronunciation guides too?",
  landing:
    "Great choice! A carbon-themed landing page should use:\n\n• Deep black background (#0a0a0f)\n• Neon cyan accents (oklch 0.82 0.20 195)\n• Carbon-fiber texture overlays\n• Glassmorphism cards with subtle borders\n• Animated grid background\n\nWant me to scaffold the full code?",
  default:
    "Great question. I can help with that. Abbas AI processes your prompt through a multi-step reasoning pipeline — first understanding intent, then retrieving relevant knowledge, and finally composing a structured response. Could you give me a bit more detail on what you're trying to accomplish so I can tailor the answer?",
};

function getResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("prime")) return RESPONSES.prime;
  if (lower.includes("quantum")) return RESPONSES.quantum;
  if (lower.includes("translate")) return RESPONSES.translate;
  if (lower.includes("carbon") || lower.includes("landing")) return RESPONSES.landing;
  return RESPONSES.default;
}

function ChatMessage({ msg }: { msg: Msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          isUser
            ? "bg-gradient-to-br from-[oklch(0.30_0.10_240)] to-[oklch(0.20_0.05_240)] text-[oklch(0.80_0.05_240)] ring-1 ring-[oklch(0.82_0.20_195/0.15)]"
            : "bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] text-[oklch(0.05_0.005_240)] shadow-[0_0_15px_oklch(0.82_0.20_195/0.4)]"
        }`}
      >
        {isUser ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4" strokeWidth={2.5} />}
      </div>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "bg-[oklch(0.18_0.02_240/0.8)] text-white ring-1 ring-[oklch(0.82_0.20_195/0.1)]"
            : "bg-gradient-to-br from-[oklch(0.13_0.02_240/0.95)] to-[oklch(0.10_0.01_240/0.95)] text-[oklch(0.92_0.02_240)] ring-1 ring-[oklch(0.82_0.20_195/0.2)]"
        }`}
      >
        <pre className="whitespace-pre-wrap break-words font-sans">{msg.text}</pre>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] text-[oklch(0.05_0.005_240)] shadow-[0_0_15px_oklch(0.82_0.20_195/0.4)]">
        <Sparkles className="h-4 w-4" strokeWidth={2.5} />
      </div>
      <div className="flex items-center gap-1 rounded-2xl bg-[oklch(0.13_0.02_240/0.95)] px-4 py-4 ring-1 ring-[oklch(0.82_0.20_195/0.2)]">
        {[0, 150, 300].map((d) => (
          <span
            key={d}
            className="h-2 w-2 rounded-full bg-[oklch(0.82_0.20_195)]"
            style={{
              animation: "ping 1.4s cubic-bezier(0, 0, 0.2, 1) infinite",
              animationDelay: `${d}ms`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function LiveChatDemo() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Hey! I'm Abbas AI. Try one of the suggestions below or ask me anything — code, translation, explanations, ideas.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    setMessages((m) => [...m, { role: "user", text: trimmed }]);
    setInput("");
    setTyping(true);
    const delay = 900 + Math.random() * 600;
    setTimeout(() => {
      const reply = getResponse(trimmed);
      setMessages((m) => [...m, { role: "assistant", text: reply }]);
      setTyping(false);
    }, delay);
  };

  return (
    <section id="demo" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div
          ref={ref}
          className="mx-auto mb-12 max-w-3xl text-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.20_195/0.25)] bg-[oklch(0.10_0.01_240/0.6)] px-3 py-1 text-xs font-medium text-[oklch(0.82_0.20_195)]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[oklch(0.82_0.20_195)] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[oklch(0.82_0.20_195)]" />
            </span>
            LIVE DEMO — NO SIGNUP
          </div>
          <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Try Abbas AI <span className="gradient-text">right now.</span>
          </h2>
          <p className="mt-5 text-balance text-base text-[oklch(0.65_0.02_240)] sm:text-lg">
            This is a fully interactive preview running entirely in your browser. No account, no
            API key — just type and watch the magic happen.
          </p>
        </div>

        {/* Chat window */}
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[oklch(0.82_0.20_195/0.2)] bg-[oklch(0.06_0.005_240/0.85)] shadow-[0_0_60px_oklch(0.82_0.20_195/0.12)] backdrop-blur-xl">
          {/* Window chrome */}
          <div className="flex items-center justify-between border-b border-[oklch(0.82_0.20_195/0.15)] bg-[oklch(0.08_0.005_240/0.6)] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[oklch(0.65_0.25_25/0.7)]" />
              <span className="h-3 w-3 rounded-full bg-[oklch(0.75_0.18_70/0.7)]" />
              <span className="h-3 w-3 rounded-full bg-[oklch(0.78_0.20_200/0.7)]" />
              <span className="ml-3 text-xs font-medium text-[oklch(0.55_0.02_240)]">
                abbas-ai://console
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[oklch(0.55_0.02_240)]">
              <Cpu className="h-3.5 w-3.5 text-[oklch(0.82_0.20_195)]" />
              <span>Neural Engine v4.0</span>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="carbon-scroll max-h-[440px] min-h-[300px] space-y-4 overflow-y-auto p-4 sm:p-6"
          >
            {messages.map((m, i) => (
              <ChatMessage key={i} msg={m} />
            ))}
            {typing && <TypingIndicator />}
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div className="border-t border-[oklch(0.82_0.20_195/0.1)] px-4 py-3 sm:px-6">
              <div className="mb-2 text-xs font-medium uppercase tracking-wider text-[oklch(0.55_0.02_240)]">
                Try asking
              </div>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-[oklch(0.82_0.20_195/0.2)] bg-[oklch(0.10_0.01_240/0.6)] px-3 py-1.5 text-xs text-[oklch(0.82_0.20_195)] transition-all hover:border-[oklch(0.82_0.20_195/0.5)] hover:bg-[oklch(0.82_0.20_195/0.08)]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t border-[oklch(0.82_0.20_195/0.15)] bg-[oklch(0.08_0.005_240/0.6)] p-3 sm:p-4"
          >
            <div className="flex items-end gap-2">
              <button
                type="button"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[oklch(0.55_0.02_240)] transition-colors hover:bg-[oklch(0.15_0.01_240)] hover:text-[oklch(0.82_0.20_195)]"
                aria-label="Attach file"
              >
                <Paperclip className="h-4 w-4" />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Abbas AI anything…"
                className="flex-1 bg-transparent px-2 py-2.5 text-sm text-white placeholder:text-[oklch(0.45_0.02_240)] focus:outline-none"
              />
              <button
                type="button"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[oklch(0.55_0.02_240)] transition-colors hover:bg-[oklch(0.15_0.01_240)] hover:text-[oklch(0.82_0.20_195)]"
                aria-label="Voice input"
              >
                <Mic className="h-4 w-4" />
              </button>
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] text-[oklch(0.05_0.005_240)] shadow-[0_0_15px_oklch(0.82_0.20_195/0.4)] transition-all hover:shadow-[0_0_25px_oklch(0.82_0.20_195/0.7)] disabled:opacity-40 disabled:shadow-none"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Disclaimer */}
        <p className="mt-4 text-center text-xs text-[oklch(0.45_0.02_240)]">
          Demo runs entirely in your browser with simulated responses. Production version
          connects to real Abbas AI inference clusters.
        </p>
      </div>
    </section>
  );
}
