export type Role = "user" | "assistant" | "system";

export type Message = {
  id?: string;
  role: Role;
  content: string;
  createdAt?: string;
};

export type Conversation = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  _count?: { messages: number };
};

export type ConversationWithMessages = Conversation & {
  messages: Message[];
};

export type StreamChatParams = {
  messages: { role: Role; content: string }[];
  conversationId?: string;
  anonymous?: boolean;
  signal?: AbortSignal;
  onToken: (token: string) => void;
};

/**
 * Calls /api/chat and streams tokens via callback.
 * Returns the conversationId (from X-Conversation-Id header) if available.
 */
export async function streamChat({
  messages,
  conversationId,
  anonymous,
  signal,
  onToken,
}: StreamChatParams): Promise<{ conversationId?: string }> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, conversationId, anonymous }),
    signal,
  });

  if (!res.ok) {
    let errMsg = `HTTP ${res.status}`;
    try {
      const err = await res.json();
      errMsg = err.error || errMsg;
    } catch {}
    throw new Error(errMsg);
  }
  if (!res.body) throw new Error("No response body");

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    onToken(decoder.decode(value, { stream: true }));
  }

  const newConvId = res.headers.get("X-Conversation-Id") || undefined;
  return { conversationId: newConvId || conversationId };
}
