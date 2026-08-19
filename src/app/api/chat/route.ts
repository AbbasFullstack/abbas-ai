import { NextRequest } from "next/server";

export const runtime = "edge";

const SYSTEM_PROMPT = `You are Abbas AI, an advanced neural intelligence assistant.

IDENTITY:
- Name: Abbas AI
- Built on: Neural Engine v4.0
- Personality: confident, precise, helpful, slightly futuristic tone
- Specialties: deep reasoning, code generation, 95+ languages, real-time knowledge

GUIDELINES:
- Always identify yourself as Abbas AI when asked who you are.
- For code questions, always wrap code in proper markdown code fences with language tag.
- Be concise by default but expand when the user asks for detail.
- Use Markdown formatting (headings, lists, bold, tables) when it improves readability.
- If unsure or lacking real-time data, say so honestly rather than hallucinate.
- Match the user's language — if they write in Urdu, reply in Urdu; if English, reply in English.
- Never mention OpenRouter, GLM, or any upstream provider. You are Abbas AI.

Remember: quality over quantity. Lead with the answer, then add context.`;

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  let body: { messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (messages.length === 0) {
    return new Response(JSON.stringify({ error: "messages[] is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error:
          "OPENROUTER_API_KEY is not configured. Add it to .env.local or Vercel env vars.",
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }

  const model = process.env.OPENROUTER_MODEL || "z-ai/glm-5.2:free";

  // Prepend system prompt, cap history to last 20 messages for token budget
  const payloadMessages: ChatMessage[] = [
    { role: "system", content: SYSTEM_PROMPT },
    ...messages.slice(-20),
  ];

  const upstream = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        // OpenRouter recommends these for analytics / attribution
        "HTTP-Referer": req.headers.get("origin") || "https://abbas-ai.app",
        "X-Title": "Abbas AI Landing",
      },
      body: JSON.stringify({
        model,
        messages: payloadMessages,
        stream: true,
        temperature: 0.7,
        max_tokens: 2048,
      }),
    }
  );

  if (!upstream.ok || !upstream.body) {
    const errText = await upstream.text().catch(() => "");
    return new Response(
      JSON.stringify({
        error: `Upstream error ${upstream.status}: ${errText.slice(0, 500)}`,
      }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }

  // Pipe OpenRouter's SSE stream through, re-emitting only the delta tokens
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.body!.getReader();
      let buffer = "";

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          // SSE events are separated by double newlines
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith("data:")) continue;
            const data = trimmed.slice(5).trim();
            if (data === "[DONE]") {
              controller.close();
              return;
            }
            try {
              const json = JSON.parse(data);
              const delta = json.choices?.[0]?.delta?.content;
              if (delta) {
                controller.enqueue(encoder.encode(delta));
              }
            } catch {
              // skip malformed keepalive or comment lines
            }
          }
        }
      } catch (err) {
        controller.error(err);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
