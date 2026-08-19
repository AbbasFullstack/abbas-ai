import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { SYSTEM_PROMPT, generateChatTitle } from "@/lib/ai-prompt";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  // ── Auth (optional — works for both logged-in and anonymous users) ──
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  // ── Parse body ──
  let body: {
    messages?: ChatMessage[];
    conversationId?: string;
    anonymous?: boolean;
  };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const incomingMessages = Array.isArray(body.messages) ? body.messages : [];
  if (incomingMessages.length === 0) {
    return Response.json({ error: "messages[] is required" }, { status: 400 });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error:
          "OPENROUTER_API_KEY is not configured. Add it to .env.local or Vercel env vars.",
      },
      { status: 503 }
    );
  }

  const model = process.env.OPENROUTER_MODEL || "z-ai/glm-5.2:free";

  // ── Database integration (only if logged in) ──
  let conversationId = body.conversationId;
  let lastUserMessageContent = "";

  // Find the last user message for DB storage
  for (let i = incomingMessages.length - 1; i >= 0; i--) {
    if (incomingMessages[i].role === "user") {
      lastUserMessageContent = incomingMessages[i].content;
      break;
    }
  }

  if (userId && !body.anonymous) {
    try {
      // Create conversation if doesn't exist
      if (!conversationId) {
        const conversation = await db.conversation.create({
          data: {
            userId,
            title: await generateChatTitle(lastUserMessageContent),
          },
        });
        conversationId = conversation.id;

        // Save all prior messages (in case they were sent before conversation existed)
        for (const m of incomingMessages) {
          if (m.role === "system") continue;
          await db.message.create({
            data: {
              conversationId,
              role: m.role,
              content: m.content,
            },
          });
        }
      } else {
        // Verify ownership
        const conv = await db.conversation.findUnique({
          where: { id: conversationId },
          select: { userId: true },
        });
        if (!conv || conv.userId !== userId) {
          return Response.json({ error: "Forbidden" }, { status: 403 });
        }

        // Save only the latest user message (older ones already in DB)
        if (lastUserMessageContent) {
          // Check if this message is already saved (regenerate scenario)
          const existingRecent = await db.message.findFirst({
            where: { conversationId, role: "user" },
            orderBy: { createdAt: "desc" },
          });
          if (
            !existingRecent ||
            existingRecent.content !== lastUserMessageContent
          ) {
            await db.message.create({
              data: {
                conversationId,
                role: "user",
                content: lastUserMessageContent,
              },
            });
          }
        }
      }
    } catch (err) {
      console.error("[api/chat] DB error:", err);
      // Non-fatal — proceed without persistence
    }
  }

  // ── Build payload for OpenRouter ──
  const payloadMessages: ChatMessage[] = [
    { role: "system", content: SYSTEM_PROMPT },
    ...incomingMessages.slice(-20), // cap history
  ];

  // ── Call OpenRouter ──
  const upstream = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "HTTP-Referer": req.headers.get("origin") || "https://abbas-ai.app",
        "X-Title": "Abbas AI",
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
    return Response.json(
      {
        error: `Upstream error ${upstream.status}: ${errText.slice(0, 500)}`,
      },
      { status: 502 }
    );
  }

  // ── Stream tokens to client ──
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  let fullResponse = "";

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.body!.getReader();
      let buffer = "";

      // Helper: save assistant message to DB once stream completes
      const finalize = async () => {
        if (
          userId &&
          !body.anonymous &&
          conversationId &&
          fullResponse.trim().length > 0
        ) {
          try {
            await db.message.create({
              data: {
                conversationId,
                role: "assistant",
                content: fullResponse,
              },
            });
            // Touch conversation to bump updatedAt (sorting)
            await db.conversation.update({
              where: { id: conversationId },
              data: { updatedAt: new Date() },
            });
          } catch (err) {
            console.error("[api/chat] save assistant msg failed:", err);
          }
        }
      };

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith("data:")) continue;
            const data = trimmed.slice(5).trim();
            if (data === "[DONE]") {
              await finalize();
              controller.close();
              return;
            }
            try {
              const json = JSON.parse(data);
              const delta = json.choices?.[0]?.delta?.content;
              if (delta) {
                fullResponse += delta;
                controller.enqueue(encoder.encode(delta));
              }
            } catch {
              // skip malformed lines
            }
          }
        }
        await finalize();
        controller.close();
      } catch (err) {
        await finalize();
        controller.error(err);
      }
    },
  });

  // Pass conversationId back via headers (so client can save it for future messages)
  const headers = new Headers({
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    "X-Accel-Buffering": "no",
  });
  if (conversationId) {
    headers.set("X-Conversation-Id", conversationId);
  }

  return new Response(stream, { headers });
}
