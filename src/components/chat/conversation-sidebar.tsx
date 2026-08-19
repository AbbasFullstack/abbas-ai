"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  MessageSquare,
  Trash2,
  Pencil,
  Check,
  X,
  Sparkles,
  LogOut,
  Loader2,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import type { Conversation } from "@/lib/chat-client";

type Props = {
  activeId?: string;
  onSelect: (id: string) => void;
  onNew: () => void;
  refreshKey: number; // bump to force reload
  onRefreshed?: () => void;
};

export function ConversationSidebar({
  activeId,
  onSelect,
  onNew,
  refreshKey,
  onRefreshed,
}: Props) {
  const { data: session } = useSession();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/conversations");
      if (res.ok) {
        const data = await res.json();
        setConversations(data.conversations || []);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
      onRefreshed?.();
    }
  };

  useEffect(() => {
    load();
  }, [refreshKey]);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Delete this conversation? This cannot be undone.")) return;
    await fetch(`/api/conversations/${id}`, { method: "DELETE" });
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeId === id) onNew();
  };

  const startEdit = (conv: Conversation, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(conv.id);
    setEditTitle(conv.title);
  };

  const saveEdit = async (id: string) => {
    if (!editTitle.trim()) {
      setEditingId(null);
      return;
    }
    await fetch(`/api/conversations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle.trim() }),
    });
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: editTitle.trim() } : c))
    );
    setEditingId(null);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen((v) => !v)}
        className="fixed left-3 top-20 z-30 flex h-10 w-10 items-center justify-center rounded-lg border border-[oklch(0.82_0.20_195/0.2)] bg-[oklch(0.10_0.01_240/0.9)] text-[oklch(0.82_0.20_195)] backdrop-blur-sm lg:hidden"
        aria-label="Toggle sidebar"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
      </button>

      {/* Backdrop (mobile) */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-[oklch(0.82_0.20_195/0.15)] bg-[oklch(0.05_0.005_240/0.95)] backdrop-blur-xl transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Brand */}
        <div className="flex h-16 items-center gap-2.5 border-b border-[oklch(0.82_0.20_195/0.15)] px-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.55_0.20_240)] shadow-[0_0_20px_oklch(0.82_0.20_195/0.5)]">
              <Sparkles className="h-5 w-5 text-[oklch(0.05_0.005_240)]" strokeWidth={2.5} />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-base font-bold tracking-tight text-white">
                Abbas<span className="neon-text-soft"> AI</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[oklch(0.55_0.10_200)]">
                By Abbas Hussain
              </span>
            </div>
          </Link>
        </div>

        {/* New chat */}
        <div className="p-3">
          <button
            onClick={() => {
              onNew();
              setMobileOpen(false);
            }}
            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] px-4 py-2.5 text-sm font-semibold text-[oklch(0.05_0.005_240)] shadow-[0_0_20px_oklch(0.82_0.20_195/0.4)] transition-all hover:shadow-[0_0_30px_oklch(0.82_0.20_195/0.7)]"
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            New Chat
          </button>
        </div>

        {/* Conversation list */}
        <div className="carbon-scroll flex-1 overflow-y-auto px-2 pb-2">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-8 text-xs text-[oklch(0.55_0.02_240)]">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Loading conversations…
            </div>
          ) : conversations.length === 0 ? (
            <div className="px-3 py-8 text-center text-xs text-[oklch(0.55_0.02_240)]">
              No conversations yet.
              <br />
              Start a new chat to begin.
            </div>
          ) : (
            <ul className="space-y-1">
              {conversations.map((conv) => (
                <li key={conv.id}>
                  <div
                    onClick={() => {
                      onSelect(conv.id);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "group flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                      activeId === conv.id
                        ? "bg-[oklch(0.18_0.02_240/0.9)] text-white ring-1 ring-[oklch(0.82_0.20_195/0.3)]"
                        : "text-[oklch(0.65_0.02_240)] hover:bg-[oklch(0.12_0.01_240)] hover:text-white"
                    )}
                  >
                    {editingId === conv.id ? (
                      <input
                        autoFocus
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveEdit(conv.id);
                          if (e.key === "Escape") setEditingId(null);
                        }}
                        className="flex-1 rounded bg-[oklch(0.20_0.02_240)] px-2 py-0.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[oklch(0.82_0.20_195)]"
                      />
                    ) : (
                      <span className="flex-1 truncate">{conv.title}</span>
                    )}

                    {editingId === conv.id ? (
                      <div className="flex items-center gap-0.5">
                        <button
                          onClick={() => saveEdit(conv.id)}
                          className="rounded p-1 text-[oklch(0.78_0.20_160)] hover:bg-[oklch(0.25_0.05_160/0.3)]"
                          aria-label="Save"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="rounded p-1 text-[oklch(0.65_0.02_240)] hover:bg-[oklch(0.25_0.02_240)]"
                          aria-label="Cancel"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
                        <button
                          onClick={(e) => startEdit(conv, e)}
                          className="rounded p-1 text-[oklch(0.65_0.02_240)] hover:bg-[oklch(0.25_0.02_240)] hover:text-[oklch(0.82_0.20_195)]"
                          aria-label="Rename"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={(e) => handleDelete(conv.id, e)}
                          className="rounded p-1 text-[oklch(0.65_0.02_240)] hover:bg-[oklch(0.30_0.10_25/0.4)] hover:text-[oklch(0.85_0.10_25)]"
                          aria-label="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* User card */}
        <div className="border-t border-[oklch(0.82_0.20_195/0.15)] p-3">
          <div className="flex items-center gap-2.5 rounded-lg bg-[oklch(0.10_0.01_240/0.6)] px-3 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[oklch(0.78_0.20_200)] to-[oklch(0.60_0.20_240)] text-xs font-bold text-[oklch(0.05_0.005_240)]">
              {session?.user?.name?.[0]?.toUpperCase() ?? "U"}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-white">
                {session?.user?.name ?? "User"}
              </div>
              <div className="truncate text-[10px] text-[oklch(0.55_0.02_240)]">
                {session?.user?.email}
              </div>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="rounded-md p-1.5 text-[oklch(0.65_0.02_240)] transition-colors hover:bg-[oklch(0.25_0.02_240)] hover:text-[oklch(0.85_0.10_25)]"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
