"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Send, Sparkles, StopCircle, AlertTriangle } from "lucide-react";
import { MessageItem } from "./message-item";
import type { Message, Role } from "@/lib/chat-client";
import { streamChat } from "@/lib/chat-client";

type Props = {
  conversationId?: string;
  onConversationCreated?: (id: string) => void;
  onConversationChanged?: () => void;
  anonymous?: boolean; // landing page mode — don't persist
};

const WELCOME: Message = {
  role: "assistant",
  content:
    "Hey! I'm **Abbas AI**, created by **Abbas Hussain**. Ask me anything — code, explanations, translations, ideas. Try asking: *\"Who created you?\"*",
};

export function ChatArea({
  conversationId,
  onConversationCreated,
  onConversationChanged,
  anonymous,
}: Props) {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeConvId, setActiveConvId] = useState<string | undefined>(conversationId);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Load conversation history when ID changes
  useEffect(() => {
    setActiveConvId(conversationId);
    if (!conversationId || anonymous) {
      setMessages([WELCOME]);
      return;
    }
    (async () => {
      try {
        const res = await fetch(`/api/conversations/${conversationId}`);
        if (!res.ok) return;
        const data = await res.json();
        const msgs = (data.conversation?.messages || []).map(
          (m: { id: string; role: Role; content: string; createdAt: string }) => ({
            id: m.id,
            role: m.role,
            content: m.content,
            createdAt: m.createdAt,
          })
        );
        setMessages(msgs.length > 0 ? msgs : [WELCOME]);
      } catch {
        setMessages([WELCOME]);
      }
    })();
  }, [conversationId, anonymous]);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, streaming]);

  // Auto-resize textarea
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [input]);

  const send = useCallback(
    async (override?: string) => {
      const text = (override ?? input).trim();
      if (!text || streaming) return;

      setError(null);
      setInput("");

      const userMsg: Message = { role: "user", content: text };
      const assistantMsg: Message = {
        role: "assistant",
        content: "",
        streaming: true,
      };

      const history = messages.filter((m) => !m.streaming);
      const newMessages = [...history, userMsg, assistantMsg];
      setMessages(newMessages);

      // Build payload (exclude empty assistant placeholder + system role)
      const payload = [...history, userMsg]
        .filter((m) => m.role !== "system")
        .map((m) => ({ role: m.role, content: m.content }));

      setStreaming(true);
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        let received = "";
        const { conversationId: newConvId } = await streamChat({
          messages: payload,
          conversationId: activeConvId,
          anonymous,
          signal: controller.signal,
          onToken: (token) => {
            received += token;
            setMessages((prev) => {
              const copy = [...prev];
              const last = copy[copy.length - 1];
              if (last && last.role === "assistant") {
                copy[copy.length - 1] = {
                  ...last,
                  content: received,
                  streaming: true,
                };
              }
              return copy;
            });
          },
        });

        // Mark done
        setMessages((prev) => {
          const copy = [...prev];
          const last = copy[copy.length - 1];
          if (last && last.role === "assistant") {
            copy[copy.length - 1] = {
              ...last,
              content: received || "(no response)",
              streaming: false,
            };
          }
          return copy;
        });

        // If new conversation created, notify parent
        if (newConvId && newConvId !== activeConvId) {
          setActiveConvId(newConvId);
          onConversationCreated?.(newConvId);
        }
        onConversationChanged?.();
      } catch (err) {
        const aborted = (err as Error)?.name === "AbortError";
        if (!aborted) {
          setError((err as Error)?.message || "Failed to get response");
          setMessages((prev) => {
            const copy = [...prev];
            const last = copy[copy.length - 1];
            if (last && last.role === "assistant") {
              copy[copy.length - 1] = {
                ...last,
                content: last.content || "",
                streaming: false,
                error: true,
              };
            }
            return copy;
          });
        } else {
          // Keep partial content
          setMessages((prev) => {
            const copy = [...prev];
            const last = copy[copy.length - 1];
            if (last && last.role === "assistant") {
              copy[copy.length - 1] = {
                ...last,
                streaming: false,
                content: last.content || "(stopped)",
              };
            }
            return copy;
          });
        }
      } finally {
        setStreaming(false);
        abortRef.current = null;
      }
    },
    [input, streaming, messages, activeConvId, anonymous, onConversationCreated, onConversationChanged]
  );

  const stop = () => {
    abortRef.current?.abort();
  };

  const regenerate = useCallback(async () => {
    // Find last user message
    const lastUserIdx = [...messages].reverse().findIndex((m) => m.role === "user");
    if (lastUserIdx === -1) return;
    const realIdx = messages.length - 1 - lastUserIdx;
    const lastUser = messages[realIdx];

    // Remove everything after the last user message
    const trimmed = messages.slice(0, realIdx + 1);
    setMessages([
      ...trimmed,
      { role: "assistant", content: "", streaming: true },
    ]);

    setStreaming(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      let received = "";
      const payload = trimmed
        .filter((m) => m.role !== "system")
        .map((m) => ({ role: m.role, content: m.content }));

      const { conversationId: newConvId } = await streamChat({
        messages: payload,
        conversationId: activeConvId,
        anonymous,
        signal: controller.signal,
        onToken: (token) => {
          received += token;
          setMessages((prev) => {
            const copy = [...prev];
            const last = copy[copy.length - 1];
            if (last && last.role === "assistant") {
              copy[copy.length - 1] = {
                ...last,
                content: received,
                streaming: true,
              };
            }
            return copy;
          });
        },
      });
      setMessages((prev) => {
        const copy = [...prev];
        const last = copy[copy.length - 1];
        if (last && last.role === "assistant") {
          copy[copy.length - 1] = {
            ...last,
            content: received || "(no response)",
            streaming: false,
          };
        }
        return copy;
      });
      if (newConvId && newConvId !== activeConvId) {
        setActiveConvId(newConvId);
        onConversationCreated?.(newConvId);
      }
    } catch {
      setMessages((prev) => {
        const copy = [...prev];
        const last = copy[copy.length - 1];
        if (last && last.role === "assistant") {
          copy[copy.length - 1] = {
            ...last,
            streaming: false,
            error: true,
            content: last.content || "",
          };
        }
        return copy;
      });
    } finally {
      setStreaming(false);
    }
  }, [messages, activeConvId, anonymous, onConversationCreated]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const visibleMessages = messages.filter((m) => m.content || m.streaming || m.error);

  return (
    <div className="flex h-full flex-col">
      {/* Top bar */}
      <header className="flex h-16 items-center justify-between border-b border-[oklch(0.82_0.20_195/0.15)] bg-[oklch(0.05_0.005_240/0.6)] px-4 backdrop-blur-xl sm:px-6 lg:pl-80">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[oklch(0.82_0.20_195)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[oklch(0.82_0.20_195)]" />
          </span>
          <span className="text-sm font-semibold text-white">
            Abbas AI <span className="text-[oklch(0.55_0.02_240)]">· GLM-5.2</span>
          </span>
        </div>
        {anonymous && (
          <span className="rounded-full border border-[oklch(0.75_0.18_70/0.4)] bg-[oklch(0.30_0.10_25/0.2)] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[oklch(0.85_0.10_25)]">
            Guest mode
          </span>
        )}
      </header>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="carbon-scroll flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:pl-80 lg:pr-8"
      >
        <div className="mx-auto max-w-3xl space-y-6">
          {visibleMessages.length === 0 && (
            <div className="py-20 text-center">
              <Sparkles className="mx-auto mb-4 h-10 w-10 text-[oklch(0.82_0.20_195/0.5)]" />
              <p className="text-sm text-[oklch(0.55_0.02_240)]">
                Start the conversation.
              </p>
            </div>
          )}
          {visibleMessages.map((m, i) => (
            <MessageItem
              key={m.id ?? i}
              role={m.role}
              content={m.content}
              streaming={m.streaming}
              error={m.error}
              canRegenerate={
                !streaming &&
                i === visibleMessages.length - 1 &&
                m.role === "assistant" &&
                !m.error
              }
              onRegenerate={regenerate}
            />
          ))}
          {error && (
            <div className="rounded-lg border border-[oklch(0.65_0.20_25/0.4)] bg-[oklch(0.30_0.10_25/0.15)] px-4 py-3 text-sm text-[oklch(0.85_0.10_25)]">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-[oklch(0.82_0.20_195/0.15)] bg-[oklch(0.05_0.005_240/0.6)] px-4 py-4 backdrop-blur-xl sm:px-6 lg:pl-80 lg:pr-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-end gap-2 rounded-2xl border border-[oklch(0.82_0.20_195/0.25)] bg-[oklch(0.10_0.01_240/0.8)] p-2 backdrop-blur-sm focus-within:border-[oklch(0.82_0.20_195/0.5)]">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Message Abbas AI…  (Enter to send, Shift+Enter for new line)"
              rows={1}
              className="carbon-scroll flex-1 resize-none bg-transparent px-3 py-2 text-sm text-white placeholder:text-[oklch(0.45_0.02_240)] focus:outline-none"
              style={{ maxHeight: 200 }}
            />
            {streaming ? (
              <button
                onClick={stop}
                className="flex h-10 items-center gap-1.5 rounded-lg border border-[oklch(0.65_0.20_25/0.5)] bg-[oklch(0.30_0.15_25/0.2)] px-4 text-sm font-semibold text-[oklch(0.85_0.10_25)] transition-colors hover:bg-[oklch(0.30_0.15_25/0.4)]"
              >
                <StopCircle className="h-4 w-4" />
                Stop
              </button>
            ) : (
              <button
                onClick={() => send()}
                disabled={!input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] text-[oklch(0.05_0.005_240)] shadow-[0_0_15px_oklch(0.82_0.20_195/0.4)] transition-all hover:shadow-[0_0_25px_oklch(0.82_0.20_195/0.7)] disabled:opacity-40 disabled:shadow-none"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            )}
          </div>
          <p className="mt-2 text-center text-[11px] text-[oklch(0.45_0.02_240)]">
            {anonymous
              ? "Guest mode — sign up to save chat history."
              : "Abbas AI can make mistakes. Verify important info."}
          </p>
        </div>
      </div>
    </div>
  );
}
