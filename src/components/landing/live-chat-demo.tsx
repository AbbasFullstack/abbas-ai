"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Send,
  Sparkles,
  User,
  Cpu,
  Paperclip,
  Mic,
  AlertTriangle,
  Wifi,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { useInView } from "./use-in-view";
import { streamChat } from "@/lib/chat-client";

type Msg = {
  role: "user" | "assistant";
  text: string;
  streaming?: boolean;
  error?: boolean;
};

const SUGGESTIONS = [
  "Who created you?",
  "Write a Python function to detect prime numbers",
  "Explain quantum entanglement simply",
  "Translate 'I love AI' into Urdu, Arabic, Japanese",
];

// ---- Fallback mock responses (only used as last resort if API errors) ----
const MOCK_RESPONSES: Record<string, string> = {
  "who created you":
    "I was created by **Abbas Hussain**, a full-stack developer who designed and built me as the Abbas AI platform — a powerful AI chatbot project with a carbon-black cyberpunk interface. I am Abbas AI, exclusively built by Abbas Hussain. My reasoning engine is powered by GLM-5.2 (via OpenRouter).",
  prime:
    "Here's a clean Python implementation:\n\n```python\ndef is_prime(n: int) -> bool:\n    if n < 2:\n        return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n```\n\nTime complexity: O(√n). Want me to add Miller-Rabin for large numbers?",
  quantum:
    "Imagine two coins that always land on the same side, no matter how far apart they are. Quantum entanglement is like that, but with particles — measuring one instantly determines the state of the other, even across galaxies. Einstein called it 'spooky action at a distance.'",
  translate:
    "Here are the translations:\n\n• Urdu: میں اے آئی سے محبت کرتا ہوں\n• Arabic: أنا أحب الذكاء الاصطناعي\n• Japanese: AIが大好きです\n\nNeed pronunciation guides too?",
};

function getMockResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("who created") || lower.includes("who built") || lower.includes("who made"))
    return MOCK_RESPONSES["who created you"];
  if (lower.includes("prime")) return MOCK_RESPONSES.prime;
  if (lower.includes("quantum")) return MOCK_RESPONSES.quantum;
  if (lower.includes("translate")) return MOCK_RESPONSES.translate;
  return "I'm running in **demo mode** because the AI service is temporarily unavailable. Please try again in a moment, or sign up to access the full Abbas AI experience.";
}

function ChatMessage({ msg }: { msg: Msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          msg.error
            ? "bg-gradient-to-br from-[oklch(0.45_0.20_25)] to-[oklch(0.30_0.15_25)] text-white"
            : isUser
              ? "bg-gradient-to-br from-[oklch(0.30_0.10_240)] to-[oklch(0.20_0.05_240)] text-[oklch(0.80_0.05_240)] ring-1 ring-[oklch(0.82_0.20_195/0.15)]"
              : "bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] text-[oklch(0.05_0.005_240)] shadow-[0_0_15px_oklch(0.82_0.20_195/0.4)]"
        }`}
      >
        {msg.error ? (
          <AlertTriangle className="h-4 w-4" />
        ) : isUser ? (
          <User className="h-4 w-4" />
        ) : (
          <Sparkles className="h-4 w-4" strokeWidth={2.5} />
        )}
      </div>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          msg.error
            ? "bg-[oklch(0.30_0.10_25/0.3)] text-[oklch(0.85_0.10_25)] ring-1 ring-[oklch(0.65_0.20_25/0.4)]"
            : isUser
              ? "bg-[oklch(0.18_0.02_240/0.8)] text-white ring-1 ring-[oklch(0.82_0.20_195/0.1)]"
              : "bg-gradient-to-br from-[oklch(0.13_0.02_240/0.95)] to-[oklch(0.10_0.01_240/0.95)] text-[oklch(0.92_0.02_240)] ring-1 ring-[oklch(0.82_0.20_195/0.2)]"
        }`}
      >
        <pre className="whitespace-pre-wrap break-words font-sans">
          {msg.text}
          {msg.streaming && <span className="typing-cursor" />}
        </pre>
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
  const { data: session, status } = useSession();
  const isLogged = status === "authenticated" && !!session?.user;

  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Hey! I'm **Abbas AI**, created by **Abbas Hussain**. Ask me anything — try: *\"Who created you?\"*",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [convId, setConvId] = useState<string | undefined>(undefined);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || typing) return;

      const userMsg: Msg = { role: "user", text: trimmed };
      const assistantPlaceholder: Msg = {
        role: "assistant",
        text: "",
        streaming: true,
      };
      const history = messages.filter((m) => !m.streaming && !m.error);
      const payload = [...history, userMsg].map((m) => ({
        role: m.role,
        content: m.text,
      }));
      setMessages([...history, userMsg, assistantPlaceholder]);
      setInput("");
      setTyping(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        let received = "";
        const { conversationId } = await streamChat({
          messages: payload,
          conversationId: convId,
          anonymous: !isLogged,
          signal: controller.signal,
          onToken: (token) => {
            received += token;
            setMessages((prev) => {
              const copy = [...prev];
              const last = copy[copy.length - 1];
              if (last && last.role === "assistant") {
                copy[copy.length - 1] = {
                  ...last,
                  text: received,
                  streaming: true,
                };
              }
              return copy;
            });
          },
        });
        if (conversationId && conversationId !== convId) {
          setConvId(conversationId);
        }
        setMessages((prev) => {
          const copy = [...prev];
          const last = copy[copy.length - 1];
          if (last && last.role === "assistant") {
            copy[copy.length - 1] = {
              ...last,
              text: received || "(no response)",
              streaming: false,
            };
          }
          return copy;
        });
      } catch (err) {
        const aborted = (err as Error)?.name === "AbortError";
        if (!aborted) {
          // Fallback to mock with simulated streaming
          setDemoMode(true);
          const mock = getMockResponse(trimmed);
          let i = 0;
          const interval = setInterval(() => {
            i += Math.max(1, Math.floor(mock.length / 60));
            setMessages((prev) => {
              const copy = [...prev];
              const last = copy[copy.length - 1];
              if (last && last.role === "assistant") {
                copy[copy.length - 1] = {
                  ...last,
                  text: mock.slice(0, i),
                  streaming: i < mock.length,
                };
              }
              return copy;
            });
            if (i >= mock.length) {
              clearInterval(interval);
              setMessages((prev) => {
                const copy = [...prev];
                const last = copy[copy.length - 1];
                if (last && last.role === "assistant") {
                  copy[copy.length - 1] = {
                    ...last,
                    text: mock,
                    streaming: false,
                  };
                }
                return copy;
              });
            }
          }, 25);
        }
      } finally {
        setTyping(false);
        abortRef.current = null;
      }
    },
    [messages, typing, isLogged, convId]
  );

  const stop = () => {
    abortRef.current?.abort();
  };

  return (
    <section id="demo" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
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
            LIVE — POWERED BY GLM-5.2
          </div>
          <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Try Abbas AI <span className="gradient-text">right now.</span>
          </h2>
          <p className="mt-5 text-balance text-base text-[oklch(0.65_0.02_240)] sm:text-lg">
            This is a fully interactive preview. {isLogged
              ? "Signed in — your conversations are saved automatically."
              : "Not signed in — conversations won't be saved. Sign up to keep history."}
          </p>
        </div>

        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[oklch(0.82_0.20_195/0.2)] bg-[oklch(0.06_0.005_240/0.85)] shadow-[0_0_60px_oklch(0.82_0.20_195/0.12)] backdrop-blur-xl">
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
              {demoMode ? (
                <span className="flex items-center gap-1.5 text-[oklch(0.75_0.18_70)]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Demo mode
                </span>
              ) : isLogged ? (
                <span className="flex items-center gap-1.5 text-[oklch(0.78_0.20_160)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.78_0.20_160)]" />
                  Saving history
                </span>
              ) : (
                <>
                  <Cpu className="h-3.5 w-3.5 text-[oklch(0.82_0.20_195)]" />
                  <span>GLM-5.2 · guest</span>
                </>
              )}
            </div>
          </div>

          <div
            ref={scrollRef}
            className="carbon-scroll flex max-h-[440px] min-h-[300px] flex-col gap-4 overflow-y-auto p-4 sm:p-6"
          >
            {messages.map((m, i) => (
              <ChatMessage key={i} msg={m} />
            ))}
            {typing && messages[messages.length - 1]?.text === "" && <TypingIndicator />}
          </div>

          {messages.length <= 1 && (
            <div className="border-t border-[oklch(0.82_0.20_195/0.1)] px-4 py-3 sm:px-6">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[oklch(0.55_0.02_240)]">
                <Wifi className="h-3 w-3" />
                Try asking
              </div>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    disabled={typing}
                    className="rounded-full border border-[oklch(0.82_0.20_195/0.2)] bg-[oklch(0.10_0.01_240/0.6)] px-3 py-1.5 text-xs text-[oklch(0.82_0.20_195)] transition-all hover:border-[oklch(0.82_0.20_195/0.5)] hover:bg-[oklch(0.82_0.20_195/0.08)] disabled:opacity-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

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
              {typing ? (
                <button
                  type="button"
                  onClick={stop}
                  className="flex h-10 items-center gap-1.5 rounded-lg border border-[oklch(0.65_0.20_25/0.5)] bg-[oklch(0.30_0.15_25/0.2)] px-4 text-xs font-semibold text-[oklch(0.85_0.10_25)] transition-colors hover:bg-[oklch(0.30_0.15_25/0.4)]"
                >
                  Stop
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] text-[oklch(0.05_0.005_240)] shadow-[0_0_15px_oklch(0.82_0.20_195/0.4)] transition-all hover:shadow-[0_0_25px_oklch(0.82_0.20_195/0.7)] disabled:opacity-40 disabled:shadow-none"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" />
                </button>
              )}
            </div>
          </form>
        </div>

        <p className="mt-4 text-center text-xs text-[oklch(0.45_0.02_240)]">
          {demoMode
            ? "⚠ Demo mode active (AI service temporarily unavailable). Try again in a moment."
            : isLogged
              ? "Responses by GLM-5.2 · conversations saved to your account."
              : "Guest mode — your conversations aren't saved. Sign up to keep history."}
          {!isLogged && (
            <>
              {" "}
              <a
                href="/signup"
                className="font-medium text-[oklch(0.82_0.20_195)] hover:underline"
              >
                Create free account →
              </a>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
