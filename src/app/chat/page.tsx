"use client";

import { useState } from "react";
import { ConversationSidebar } from "@/components/chat/conversation-sidebar";
import { ChatArea } from "@/components/chat/chat-area";

export default function ChatPage() {
  const [activeConvId, setActiveConvId] = useState<string | undefined>(undefined);
  const [refreshKey, setRefreshKey] = useState(0);
  const [newChatKey, setNewChatKey] = useState(0);

  const handleNew = () => {
    setActiveConvId(undefined);
    setNewChatKey((k) => k + 1); // forces ChatArea reset
  };

  const handleCreated = (id: string) => {
    setActiveConvId(id);
    setRefreshKey((k) => k + 1);
  };

  const handleChanged = () => {
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[oklch(0.04_0.005_240)]">
      <ConversationSidebar
        activeId={activeConvId}
        onSelect={setActiveConvId}
        onNew={handleNew}
        refreshKey={refreshKey}
      />
      <main className="flex-1">
        <ChatArea
          key={`${activeConvId ?? "new"}-${newChatKey}`}
          conversationId={activeConvId}
          onConversationCreated={handleCreated}
          onConversationChanged={handleChanged}
        />
      </main>
    </div>
  );
}
