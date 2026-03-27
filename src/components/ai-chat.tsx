"use client";

import * as React from "react";
import {
  ArrowRightLeft,
  TrendingUp,
  Wallet,
  FileText,
  CheckCircle2,
  Plus,
  MessageSquare,
  MessagesSquare,
  Send,
} from "lucide-react";
import { AIChatInput } from "@/components/ai-chat-input";
import { ChatHistoryPanel } from "@/components/chat-history-panel";
import { DiscussionsView } from "@/components/discussions-view";
import { TelegramView } from "@/components/telegram-view";

/* ── Message primitives ─────────────────────────── */

function AIAvatar() {
  return (
    <div className="flex items-center gap-2 mb-1">
      <div className="size-6 shrink-0 rounded-full bg-primary" />
      <span className="text-[13px] leading-4 font-semibold text-foreground">
        Commune
      </span>
    </div>
  );
}

function AIText({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[14px] leading-[22px] tracking-[-0.05em] text-foreground">
      {children}
    </p>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[480px] rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[4px] bg-muted px-4 py-3">
        <p className="text-[14px] leading-[22px] tracking-[-0.05em] text-foreground">
          {text}
        </p>
      </div>
    </div>
  );
}

function PromptChips({
  prompts,
  onSelect,
}: {
  prompts: string[];
  onSelect: (p: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 mt-1">
      {prompts.map((p) => (
        <button
          key={p}
          onClick={() => onSelect(p)}
          className="px-3 py-1.5 rounded-full border border-border text-[12px] leading-[14px] text-foreground/70 cursor-pointer hover:bg-accent transition-colors"
        >
          {p}
        </button>
      ))}
    </div>
  );
}

/* ── Rich cards embedded in chat ────────────────── */

function BalanceCard() {
  return (
    <div className="rounded-xl border border-border p-4 mt-2 bg-card">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Wallet className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Treasury Overview
          </span>
        </div>
        <span className="text-[11px] leading-[14px] text-muted-foreground">
          Live
        </span>
      </div>
      <div className="text-[28px] leading-9 font-semibold text-foreground mb-3">
        60 SOL
      </div>
      <div className="flex flex-col gap-2">
        {[
          { label: "Operations", pct: 40, color: "bg-primary" },
          { label: "Growth", pct: 30, color: "bg-foreground/70" },
          { label: "Reserves", pct: 20, color: "bg-muted-foreground" },
          { label: "Emergency", pct: 10, color: "bg-muted-foreground/30" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className="text-[11px] leading-[14px] text-muted-foreground w-20">
              {item.label}
            </span>
            <div className="flex-1 h-2 rounded-full bg-accent">
              <div
                className={`h-full rounded-full ${item.color}`}
                style={{ width: `${item.pct}%` }}
              />
            </div>
            <span className="text-[11px] leading-[14px] text-muted-foreground w-8 text-right">
              {item.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TransactionTable() {
  const txns = [
    { date: "Mar 20", desc: "Member contribution — @alice", amount: "+5 SOL", positive: true },
    { date: "Mar 19", desc: "Design grant payout", amount: "-3 SOL", positive: false },
    { date: "Mar 18", desc: "Member contribution — @bob", amount: "+5 SOL", positive: true },
    { date: "Mar 17", desc: "Infrastructure costs", amount: "-1.5 SOL", positive: false },
    { date: "Mar 15", desc: "Member contribution — @carol", amount: "+5 SOL", positive: true },
  ];

  return (
    <div className="rounded-xl border border-border mt-2 bg-card overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <ArrowRightLeft className="size-4 text-foreground/70" />
        <span className="text-[13px] leading-4 font-semibold text-foreground">
          Recent Transactions
        </span>
      </div>
      {txns.map((tx, i) => (
        <div
          key={i}
          className={`flex items-center justify-between px-4 py-2.5 ${
            i < txns.length - 1 ? "border-b border-accent" : ""
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-[11px] leading-[14px] text-muted-foreground w-12">
              {tx.date}
            </span>
            <span className="text-[12px] leading-4 text-foreground/70">
              {tx.desc}
            </span>
          </div>
          <span
            className={`text-[12px] leading-4 font-medium ${
              tx.positive ? "text-[#059669]" : "text-[#DC2626]"
            }`}
          >
            {tx.amount}
          </span>
        </div>
      ))}
    </div>
  );
}

function ActionCard({ confirmed }: { confirmed: boolean }) {
  return (
    <div className="rounded-xl border border-border mt-2 bg-card overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <FileText className="size-4 text-foreground/70" />
        <span className="text-[13px] leading-4 font-semibold text-foreground">
          {confirmed ? "Transfer Confirmed" : "Confirm Transfer"}
        </span>
      </div>
      <div className="px-4 py-3 flex flex-col gap-2">
        <div className="flex justify-between text-[12px] leading-4">
          <span className="text-muted-foreground">From</span>
          <span className="text-foreground font-medium">Main Treasury</span>
        </div>
        <div className="flex justify-between text-[12px] leading-4">
          <span className="text-muted-foreground">To</span>
          <span className="text-foreground font-medium">Design Fund</span>
        </div>
        <div className="flex justify-between text-[12px] leading-4">
          <span className="text-muted-foreground">Amount</span>
          <span className="text-foreground font-medium">2 SOL</span>
        </div>
        {confirmed ? (
          <div className="flex items-center gap-1.5 mt-2 text-[#059669]">
            <CheckCircle2 className="size-4" />
            <span className="text-[12px] leading-4 font-medium">
              Transfer executed successfully
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 mt-2">
            <button className="flex-1 flex items-center justify-center rounded-[4px] px-3 py-2 bg-primary text-primary-foreground text-[12px] leading-4 cursor-pointer">
              Confirm
            </button>
            <button className="flex-1 flex items-center justify-center rounded-[4px] px-3 py-2 border border-border text-foreground/70 text-[12px] leading-4 cursor-pointer">
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Chat messages content ──────────────────────── */

function ChatMessagesContent({ activeTab }: { activeTab: string }) {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  const TREASURY_PROMPTS = [
    "Show treasury overview",
    "What's our burn rate?",
    "Recent transactions",
    "Send SOL",
  ];

  return (
    <div className="flex flex-col flex-1 min-w-0 h-full">
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="flex justify-center px-11 py-6">
          <div className="flex flex-col gap-5 w-full max-w-[640px]">
            <div className="flex flex-col gap-2">
              <AIAvatar />
              <AIText>
                Welcome to your Treasury. I can help you manage funds, review
                transactions, allocate budgets, and execute transfers. What would
                you like to do?
              </AIText>
              <PromptChips prompts={TREASURY_PROMPTS} onSelect={() => {}} />
            </div>

            <UserBubble text="Show me the treasury overview" />

            <div className="flex flex-col gap-2">
              <AIAvatar />
              <AIText>
                Here&apos;s your current treasury breakdown. You have 60 SOL
                across four allocation pots. The Operations fund is the most
                utilized.
              </AIText>
              <BalanceCard />
            </div>

            <UserBubble text="What were the last transactions?" />

            <div className="flex flex-col gap-2">
              <AIAvatar />
              <AIText>
                Here are the 5 most recent transactions. You&apos;ve had 3
                contributions and 2 outflows this week.
              </AIText>
              <TransactionTable />
              <PromptChips
                prompts={["Export as CSV", "Filter by type", "Show all"]}
                onSelect={() => {}}
              />
            </div>

            <UserBubble text="Send 2 SOL to the design fund" />

            <div className="flex flex-col gap-2">
              <AIAvatar />
              <AIText>
                I&apos;ve prepared the transfer. Please review the details below
                and confirm to execute.
              </AIText>
              <ActionCard confirmed={false} />
            </div>
          </div>
        </div>
      </div>

      <div className="shrink-0 flex justify-center px-11 pb-6">
        <div className="w-full max-w-[640px]">
          <AIChatInput pageContext={activeTab.toLowerCase()} onSend={() => {}} />
        </div>
      </div>
    </div>
  );
}

function EmptyChatContent({ title }: { title: string }) {
  return (
    <div className="flex flex-col flex-1 min-w-0 h-full items-center justify-center">
      <div className="flex flex-col items-center gap-2 text-center">
        <MessageSquare className="size-8 text-muted-foreground/30" />
        <span className="text-[14px] leading-5 font-medium text-muted-foreground">
          {title}
        </span>
        <span className="text-[12px] leading-4 text-muted-foreground">
          No messages yet in this conversation
        </span>
      </div>
    </div>
  );
}

/* ── Section tabs ────────────────────────────────── */

type ChatSection = "chats" | "discussions" | "telegram";

const SECTION_TABS: { id: ChatSection; label: string; icon: React.ElementType }[] = [
  { id: "chats", label: "Chats", icon: MessageSquare },
  { id: "discussions", label: "Discussions", icon: MessagesSquare },
  { id: "telegram", label: "Telegram", icon: Send },
];

/* ── Main chat component ────────────────────────── */

interface AIChatProps {
  activeTab?: string;
}

export function AIChat({ activeTab = "Treasury" }: AIChatProps) {
  const [chatSection, setChatSection] = React.useState<ChatSection>("chats");
  const [activeChatId, setActiveChatId] = React.useState(0);
  const [extraContexts, setExtraContexts] = React.useState<string[]>([]);

  function toggleContext(ctx: string) {
    setExtraContexts((prev) =>
      prev.includes(ctx) ? prev.filter((c) => c !== ctx) : [...prev, ctx]
    );
  }

  return (
    <div className="flex flex-col flex-1 min-w-0 h-full">
      {/* Section tab bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border shrink-0">
        <div className="flex items-center gap-1">
          {SECTION_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setChatSection(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] leading-[14px] cursor-pointer transition-colors ${
                chatSection === tab.id
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-foreground/70 hover:bg-accent"
              }`}
            >
              <tab.icon className="size-3" />
              {tab.label}
            </button>
          ))}
        </div>
        {chatSection === "chats" && (
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card text-[11px] leading-[14px] font-medium text-foreground/70 cursor-pointer hover:bg-accent transition-colors">
            <Plus className="size-3" />
            New Chat
          </button>
        )}
      </div>

      {/* Content area */}
      {chatSection === "chats" && (
        <div className="flex flex-1 min-h-0">
          <ChatHistoryPanel
            activeChatId={activeChatId}
            onSelectChat={setActiveChatId}
            activeTab={activeTab}
            selectedContexts={extraContexts}
            onToggle={toggleContext}
          />
          {activeChatId === 0 ? (
            <ChatMessagesContent activeTab={activeTab} />
          ) : activeChatId === 1 ? (
            <EmptyChatContent title="Setting up governance rules" />
          ) : (
            <EmptyChatContent title="Member onboarding flow" />
          )}
        </div>
      )}

      {chatSection === "discussions" && <DiscussionsView />}

      {chatSection === "telegram" && <TelegramView />}
    </div>
  );
}
