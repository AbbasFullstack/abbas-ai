"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Check, Copy } from "lucide-react";

type Props = { content: string };

function CodeBlock({ language, value }: { language: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="group relative my-3 overflow-hidden rounded-lg border border-[oklch(0.30_0.05_200/0.4)] bg-[oklch(0.06_0.005_240)]">
      <div className="flex items-center justify-between border-b border-[oklch(0.30_0.05_200/0.3)] bg-[oklch(0.10_0.01_240/0.6)] px-3 py-1.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[oklch(0.65_0.02_240)]">
          {language || "code"}
        </span>
        <button
          onClick={copy}
          className="flex items-center gap-1 rounded px-2 py-1 text-[11px] text-[oklch(0.65_0.02_240)] transition-colors hover:bg-[oklch(0.20_0.02_240)] hover:text-[oklch(0.82_0.20_195)]"
          aria-label="Copy code"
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
      </div>
      <SyntaxHighlighter
        language={language || "text"}
        style={oneDark}
        customStyle={{
          margin: 0,
          background: "transparent",
          padding: "1rem",
          fontSize: "13px",
          lineHeight: 1.5,
        }}
        codeTagProps={{
          style: { fontFamily: "var(--font-geist-mono), monospace" },
        }}
      >
        {value}
      </SyntaxHighlighter>
    </div>
  );
}

export function MarkdownRenderer({ content }: Props) {
  return (
    <div className="prose prose-invert max-w-none text-sm leading-relaxed">
      <ReactMarkdown
        components={{
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "");
            const isInline = !match && !String(children).includes("\n");
            if (isInline) {
              return (
                <code
                  className="rounded bg-[oklch(0.18_0.02_240/0.8)] px-1.5 py-0.5 font-mono text-[12px] text-[oklch(0.82_0.20_195)]"
                  {...props}
                >
                  {children}
                </code>
              );
            }
            return (
              <CodeBlock
                language={match?.[1] || ""}
                value={String(children).replace(/\n$/, "")}
              />
            );
          },
          pre({ children }) {
            return <>{children}</>;
          },
          a({ children, href }) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[oklch(0.82_0.20_195)] underline underline-offset-2 hover:text-[oklch(0.90_0.10_200)]"
              >
                {children}
              </a>
            );
          },
          ul({ children }) {
            return <ul className="my-2 list-disc space-y-1 pl-5">{children}</ul>;
          },
          ol({ children }) {
            return <ol className="my-2 list-decimal space-y-1 pl-5">{children}</ol>;
          },
          h1({ children }) {
            return (
              <h1 className="mb-2 mt-3 text-xl font-bold text-white">
                {children}
              </h1>
            );
          },
          h2({ children }) {
            return (
              <h2 className="mb-2 mt-3 text-lg font-bold text-white">
                {children}
              </h2>
            );
          },
          h3({ children }) {
            return (
              <h3 className="mb-1.5 mt-2 text-base font-semibold text-white">
                {children}
              </h3>
            );
          },
          p({ children }) {
            return <p className="my-2 first:mt-0 last:mb-0">{children}</p>;
          },
          blockquote({ children }) {
            return (
              <blockquote className="my-2 border-l-2 border-[oklch(0.82_0.20_195/0.5)] pl-3 text-[oklch(0.75_0.02_240)]">
                {children}
              </blockquote>
            );
          },
          table({ children }) {
            return (
              <div className="my-3 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  {children}
                </table>
              </div>
            );
          },
          th({ children }) {
            return (
              <th className="border border-[oklch(0.30_0.05_200/0.4)] bg-[oklch(0.12_0.02_240)] px-2 py-1 font-semibold text-white">
                {children}
              </th>
            );
          },
          td({ children }) {
            return (
              <td className="border border-[oklch(0.30_0.05_200/0.4)] px-2 py-1">
                {children}
              </td>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
