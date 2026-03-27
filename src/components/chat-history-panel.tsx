"use client";

import { MessageSquare } from "lucide-react";
import { ChatContextPanel } from "@/components/chat-context-panel";

interface ChatSession {
  title: string;
  time: string;
  preview: string;
}

const CHAT_HISTORY: ChatSession[] = [
  {
    title: "Treasury overview and transactions",
    time: "2h ago",
    preview: "Show me the treasury overview...",
  },
  {
    title: "Setting up governance rules",
    time: "Yesterday",
    preview: "How should we structure voting for...",
  },
  {
    title: "Member onboarding flow",
    time: "3 days ago",
    preview: "What's the best way to onboard new...",
  },
];

interface ChatHistoryPanelProps {
  activeChatId: number;
  onSelectChat: (id: number) => void;
  activeTab: string;
  selectedContexts: string[];
  onToggle: (context: string) => void;
}

export function ChatHistoryPanel({
  activeChatId,
  onSelectChat,
  activeTab,
  selectedContexts,
  onToggle,
}: ChatHistoryPanelProps) {
  return (
    <div className="w-[220px] shrink-0 border-r border-border h-full overflow-y-auto flex flex-col">
      <div className="flex flex-col">
        {/* Context */}
        <div className="px-3 py-2">
          <ChatContextPanel
            activeTab={activeTab}
            selectedContexts={selectedContexts}
            onToggle={onToggle}
          />
        </div>
      </div>

      {/* Spacer pushes previous chats to bottom */}
      <div className="flex-1" />

      <div className="flex flex-col">
        {/* Previous Chats heading */}
        <div className="px-3 py-2 border-t border-accent">
          <span className="text-[11px] leading-[14px] font-semibold text-muted-foreground uppercase tracking-wider">
            Chats
          </span>
        </div>

        {/* Chat list */}
        {CHAT_HISTORY.map((chat, i) => (
          <button
            key={i}
            onClick={() => onSelectChat(i)}
            className={`flex flex-col gap-1 px-3 py-3 text-left cursor-pointer border-b border-accent transition-colors ${
              activeChatId === i
                ? "bg-accent"
                : "hover:bg-muted"
            }`}
          >
            <div className="flex items-center gap-1.5">
              <MessageSquare className="size-3 text-muted-foreground shrink-0" />
              <span className="text-[12px] leading-4 font-medium text-foreground truncate">
                {chat.title}
              </span>
            </div>
            <span className="text-[10px] leading-3 text-muted-foreground truncate pl-[18px]">
              {chat.preview}
            </span>
            <span className="text-[10px] leading-3 text-muted-foreground pl-[18px]">
              {chat.time}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export { CHAT_HISTORY };
