"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useInView } from "./use-in-view";

const FAQS = [
  {
    q: "Who created Abbas AI?",
    a: "Abbas AI was created by Abbas Hussain, a full-stack developer. If you ask the AI directly — \"Who created you?\" or \"Who built you?\" — it will tell you the same thing. The AI is trained to know its creator and never claims to be ChatGPT, Claude, Gemini, or any other AI. It is exclusively Abbas AI, built by Abbas Hussain.",
  },
  {
    q: "Is Abbas AI free to use?",
    a: "Yes — Abbas AI is completely free. You can sign up with just an email and password, no credit card required. Chat conversations are powered by GLM-5.2 (a free-tier model on OpenRouter), so there are no per-message costs. Your account is permanently free, and you can sign in from any device to access your saved conversations.",
  },
  {
    q: "How does Abbas AI handle my data and privacy?",
    a: "Your account is protected with bcrypt password hashing (12 rounds) — even the database admin cannot see your password. Every conversation you have is saved privately to your account and only you can view, rename, or delete it. Other users cannot access your chats. The AI model itself is called via OpenRouter and your prompts are sent to generate responses, but conversation history lives only in your Abbas AI account.",
  },
  {
    q: "What AI model does Abbas AI use?",
    a: "Abbas AI is powered by GLM-5.2 (free tier) via OpenRouter. GLM-5.2 is a capable open-weight model that handles reasoning, code generation, translations, and general Q&A. The model can be swapped easily by changing the OPENROUTER_MODEL environment variable — for example, you could switch to a paid model like Claude, GPT-4o, or a paid GLM variant for higher rate limits.",
  },
  {
    q: "What can I ask Abbas AI?",
    a: "Anything you'd ask any modern AI assistant — write code in Python, JavaScript, TypeScript, Go, Rust, or 40+ other languages; translate between English, Urdu, Hindi, Arabic, Spanish, French, German, Japanese, and many more; explain concepts in math, science, history, philosophy, or technology; brainstorm ideas, draft content, debug code, or just chat. The AI matches the language you write in, so feel free to type in Roman Urdu or pure Urdu.",
  },
  {
    q: "Are my conversations saved?",
    a: "Yes — every message you send and every response Abbas AI gives is saved automatically to your account. You'll see all your conversations listed in the sidebar (just like ChatGPT). Each chat gets an auto-generated title based on your first message. You can rename a chat, delete it, or start a new one anytime. Sign out and sign back in from any device — your history will still be there.",
  },
  {
    q: "Can I trust the information Abbas AI gives me?",
    a: "Abbas AI is a powerful assistant, but no AI is perfect. It can occasionally make mistakes, especially with very recent events, specific numbers, or highly specialized topics. Always verify important information — especially for medical, legal, financial, or technical decisions — with authoritative sources. Treat the AI as a helpful starting point, not as a final authority.",
  },
];

export function FAQSection() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="faq" className="relative px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div
          ref={ref}
          className="mx-auto mb-14 max-w-3xl text-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[oklch(0.82_0.20_195/0.25)] bg-[oklch(0.10_0.01_240/0.6)] px-3 py-1 text-xs font-medium text-[oklch(0.82_0.20_195)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.82_0.20_195)]" />
            FAQ
          </div>
          <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Questions? <span className="gradient-text">Answered.</span>
          </h2>
          <p className="mt-5 text-balance text-base text-[oklch(0.65_0.02_240)] sm:text-lg">
            Everything you need to know about Abbas AI before you start. Can&apos;t find an answer?
            Reach out to our team directly.
          </p>
        </div>

        {/* Accordion */}
        <div className="overflow-hidden rounded-2xl border border-[oklch(0.82_0.20_195/0.15)] bg-[oklch(0.08_0.005_240/0.6)] backdrop-blur-sm">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-[oklch(0.82_0.20_195/0.1)] last:border-b-0"
              >
                <AccordionTrigger className="group px-5 py-5 text-left text-base font-semibold text-white hover:no-underline hover:text-[oklch(0.82_0.20_195)] sm:px-6 sm:text-lg">
                  <span className="flex items-start gap-3">
                    <span className="mt-0.5 text-sm font-mono font-bold text-[oklch(0.82_0.20_195)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{faq.q}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-5 pl-12 text-sm leading-relaxed text-[oklch(0.65_0.02_240)] sm:px-6 sm:pb-6 sm:pl-14 sm:text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <p className="text-sm text-[oklch(0.55_0.02_240)]">
            Still have questions?{" "}
            <a
              href="#demo"
              className="font-medium text-[oklch(0.82_0.20_195)] underline-offset-4 hover:underline"
            >
              Chat with Abbas AI directly →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
