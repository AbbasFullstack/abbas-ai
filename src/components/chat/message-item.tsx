"use client";

import { useState } from "react";
import { Sparkles, User, Copy, Check, RefreshCw, AlertTriangle } from "lucide-react";
import { MarkdownRenderer } from "./markdown-renderer";

type Props = {
  role: "user" | "assistant" | "system";
  content: string;
  streaming?: boolean;
  error?: boolean;
  onRegenerate?: () => void;
  canRegenerate?: boolean;
};

export function MessageItem({
  role,
  content,
  streaming,
  error,
  onRegenerate,
  canRegenerate,
}: Props) {
  const [copied, setCopied] = useState(false);
  const isUser = role === "user";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <div className={`group flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      {/* Avatar */}
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
          error
            ? "bg-gradient-to-br from-[oklch(0.45_0.20_25)] to-[oklch(0.30_0.15_25)] text-white"
            : isUser
              ? "bg-gradient-to-br from-[oklch(0.30_0.10_240)] to-[oklch(0.20_0.05_240)] text-[oklch(0.80_0.05_240)] ring-1 ring-[oklch(0.82_0.20_195/0.15)]"
              : "bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] text-[oklch(0.05_0.005_240)] shadow-[0_0_15px_oklch(0.82_0.20_195/0.4)]"
        }`}
      >
        {error ? (
          <AlertTriangle className="h-4 w-4" />
        ) : isUser ? (
          <User className="h-4 w-4" />
        ) : (
          <Sparkles className="h-4 w-4" strokeWidth={2.5} />
        )}
      </div>

      {/* Bubble */}
      <div
        className={`relative flex max-w-[85%] flex-col sm:max-w-[75%] ${
          isUser ? "items-end" : "items-start"
        }`}
      >
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            error
              ? "bg-[oklch(0.30_0.10_25/0.3)] text-[oklch(0.85_0.10_25)] ring-1 ring-[oklch(0.65_0.20_25/0.4)]"
              : isUser
                ? "bg-[oklch(0.18_0.02_240/0.8)] text-white ring-1 ring-[oklch(0.82_0.20_195/0.1)]"
                : "bg-gradient-to-br from-[oklch(0.13_0.02_240/0.95)] to-[oklch(0.10_0.01_240/0.95)] text-[oklch(0.92_0.02_240)] ring-1 ring-[oklch(0.82_0.20_195/0.2)]"
          }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap break-words">{content}</p>
          ) : (
            <>
              {content ? (
                <MarkdownRenderer content={content} />
              ) : (
                <span className="text-[oklch(0.55_0.02_240)] italic">
                  {error ? "Failed to respond." : "Thinking…"}
                </span>
              )}
              {streaming && <span className="typing-cursor" />}
            </>
          )}
        </div>

        {/* Action bar — copy / regenerate */}
        {!streaming && content && (
          <div
            className={`mt-1 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 ${
              isUser ? "justify-end" : "justify-start"
            }`}
          >
            <button
              onClick={copy}
              className="flex items-center gap-1 rounded px-2 py-0.5 text-[11px] text-[oklch(0.55_0.02_240)] transition-colors hover:bg-[oklch(0.18_0.02_240)] hover:text-[oklch(0.82_0.20_195)]"
              aria-label="Copy message"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[oklch(0.78_0.20_160)]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copy
                </>
              )}
            </button>

            {!isUser && canRegenerate && onRegenerate && (
              <button
                onClick={onRegenerate}
                className="flex items-center gap-1 rounded px-2 py-0.5 text-[11px] text-[oklch(0.55_0.02_240)] transition-colors hover:bg-[oklch(0.18_0.02_240)] hover:text-[oklch(0.82_0.20_195)]"
                aria-label="Regenerate response"
              >
                <RefreshCw className="h-3 w-3" />
                Regenerate
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
