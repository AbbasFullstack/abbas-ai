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
    q: "What makes Abbas AI different from ChatGPT or Z.ai?",
    a: "Abbas AI is built on a custom reasoning pipeline that combines multi-step chain-of-thought with real-time web retrieval, giving you answers that are both current and defensible. Unlike generic chatbots, it ships with a carbon-black cyberpunk interface designed for power users, native fluency in 95+ languages (including Urdu, Hindi, and Arabic), and a 128K token context window — all in a single workspace. You also get zero data retention by default, meaning your prompts are never used to train the model.",
  },
  {
    q: "Is Abbas AI free to use?",
    a: "Yes — there's a generous free tier that gives you up to 100 conversations per day with the standard reasoning model. Pro tier ($20/month) unlocks the advanced neural engine, 128K context, file uploads, and priority edge inference. Enterprise plans include SSO, custom personas, on-prem deployment, and dedicated capacity. You can upgrade, downgrade, or cancel anytime from the console.",
  },
  {
    q: "How does Abbas AI handle my data and privacy?",
    a: "All conversations are end-to-end encrypted in transit (TLS 1.3) and at rest (AES-256). We operate a strict zero-retention policy: prompts and responses are wiped from inference memory within 24 hours and are never used for model training. Abbas AI is SOC 2 Type II compliant and GDPR-ready. Enterprise customers can opt for fully on-prem deployment where no data ever leaves your infrastructure.",
  },
  {
    q: "Can I use Abbas AI for commercial projects and code generation?",
    a: "Absolutely. All code, content, and artifacts generated through Abbas AI are yours to use commercially with no attribution required. The Pro and Enterprise tiers include an indemnification clause protecting you from IP claims. For teams, you can share custom personas, prompt templates, and conversation history through workspace collaboration features.",
  },
  {
    q: "What languages and programming languages does Abbas AI support?",
    a: "Abbas AI converses fluently in 95+ human languages — including Urdu, Hindi, Arabic, Mandarin, Spanish, French, German, Japanese, and many regional dialects — with native-grade nuance. On the code side, it can write, debug, and refactor in 40+ programming languages: Python, JavaScript/TypeScript, Go, Rust, Java, C++, Swift, Kotlin, Ruby, PHP, SQL, and more. Syntax-aware suggestions, dependency checks, and test scaffolding are built-in.",
  },
  {
    q: "Do you offer an API for developers?",
    a: "Yes. Abbas AI ships with a clean REST API and WebSocket streaming endpoint that's drop-in compatible with the OpenAI SDK format, so most existing integrations just work. The free tier includes 1,000 API calls per month for development. Pro and Enterprise tiers unlock higher rate limits, batch processing, function calling, and tool use. Full documentation, code samples in 12 languages, and a Postman collection are available in the developer portal.",
  },
  {
    q: "How accurate is the information Abbas AI provides?",
    a: "Abbas AI is trained on a curated corpus and pairs every response with live web retrieval, so factual accuracy on current events, prices, and documentation is high. For technical, legal, or medical decisions, we always recommend human verification and provide inline citations you can click to verify sources. Our internal benchmarks show 99.2% accuracy on standard reasoning tasks, but no AI is infallible — treat it as a powerful assistant, not an oracle.",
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
