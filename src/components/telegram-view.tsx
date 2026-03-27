"use client";

import { useState } from "react";
import { Lock, Globe, ArrowLeft, Sparkles, MessageSquare, Users } from "lucide-react";

interface TelegramGroup {
  name: string;
  members: number;
  restricted: boolean;
  messages24h: number;
  activeParticipants24h: number;
  lastUpdated: string;
}

const TELEGRAM_GROUPS: TelegramGroup[] = [
  {
    name: "General",
    members: 45,
    restricted: false,
    messages24h: 127,
    activeParticipants24h: 18,
    lastUpdated: "10min ago",
  },
  {
    name: "Core Contributors",
    members: 12,
    restricted: true,
    messages24h: 34,
    activeParticipants24h: 8,
    lastUpdated: "25min ago",
  },
  {
    name: "Art & Design",
    members: 28,
    restricted: false,
    messages24h: 56,
    activeParticipants24h: 11,
    lastUpdated: "1h ago",
  },
];

interface GroupSummary {
  summary: string;
  highlights: string[];
  topics: string[];
}

const GROUP_SUMMARIES: Record<number, GroupSummary> = {
  0: {
    summary:
      "Active day in the General channel. Most discussion centered around the upcoming Q2 grant cycle and how to allocate funds between tooling, education, and open grants. Several members expressed interest in creating a formal grant application template to streamline the process.\n\nThere was also a thread about the recent SOLART token performance — members noted the 12% price increase and discussed whether to propose increasing the dividend distribution frequency. A few newer members introduced themselves and asked about the onboarding process.",
    highlights: [
      "Q2 grant allocation discussion — 50/30/20 split (tooling/education/open) gaining consensus",
      "SOLART token up 12% — dividend frequency increase proposed",
      "3 new members introduced themselves, asked about contribution guidelines",
      "Community call scheduled for Friday 3pm UTC to finalize grant criteria",
    ],
    topics: [
      "Q2 Grants",
      "SOLART Performance",
      "Onboarding",
      "Community Call",
      "Governance",
    ],
  },
  1: {
    summary:
      "Core contributors discussed the technical roadmap for the next sprint. Focus areas include improving the proposal voting UX and integrating the new Bags fee dashboard. The team also reviewed a security audit report for the treasury smart contract — no critical issues found, but two medium-severity items flagged for follow-up.\n\nBrief discussion about recruiting two more developers for the frontend team.",
    highlights: [
      "Sprint planning: voting UX improvements + Bags fee dashboard integration",
      "Security audit: no critical issues, 2 medium items to address",
      "Hiring: looking for 2 frontend developers",
    ],
    topics: ["Roadmap", "Security", "Hiring", "Sprint Planning"],
  },
  2: {
    summary:
      "Designers shared mockups for the updated gallery page layout. Feedback was generally positive, with suggestions to add filtering by medium (digital, generative, photography). Discussion about curating a featured collection for the upcoming Solana art week.\n\nA few members shared their recent artwork and received constructive feedback from the group.",
    highlights: [
      "Gallery redesign mockups shared — filtering by medium requested",
      "Solana Art Week featured collection in planning",
      "4 new artworks shared for community feedback",
    ],
    topics: ["Gallery Design", "Art Week", "Community Art", "Curation"],
  },
};

function GroupList({ onSelect }: { onSelect: (index: number) => void }) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-5 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Telegram Groups
          </span>
        </div>
        <p className="text-[11px] leading-[14px] text-muted-foreground mt-1">
          AI-generated summaries of linked Telegram chats
        </p>
      </div>
      {TELEGRAM_GROUPS.map((group, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className="flex flex-col gap-2 px-5 py-4 w-full text-left border-b border-accent cursor-pointer hover:bg-muted transition-colors"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {group.restricted ? (
                <Lock className="size-3 text-[#FBBF24]" />
              ) : (
                <Globe className="size-3 text-[#059669]" />
              )}
              <span className="text-[13px] leading-4 font-medium text-foreground">
                {group.name}
              </span>
              <span className="text-[10px] leading-3 font-medium px-1.5 py-0.5 rounded bg-[#EDE9FE] text-[#7C3AED]">
                AI Summary
              </span>
            </div>
            <span className="text-[10px] leading-3 text-muted-foreground">
              {group.lastUpdated}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] leading-[14px] text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="size-3" />
              {group.members} members
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="size-3" />
              {group.messages24h} messages (24h)
            </span>
            {group.restricted && (
              <span className="text-[#FBBF24] font-medium">Restricted</span>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}

function GroupSummaryView({
  group,
  summary,
  onBack,
}: {
  group: TelegramGroup;
  summary: GroupSummary;
  onBack: () => void;
}) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-border shrink-0">
        <button
          onClick={onBack}
          className="cursor-pointer hover:bg-accent rounded p-1"
        >
          <ArrowLeft className="size-4 text-foreground/70" />
        </button>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-[13px] leading-4 font-semibold text-foreground">
              {group.name}
            </span>
            {group.restricted ? (
              <Lock className="size-3 text-[#FBBF24]" />
            ) : (
              <Globe className="size-3 text-[#059669]" />
            )}
          </div>
          <span className="text-[10px] leading-3 text-muted-foreground">
            {group.members} members · Updated {group.lastUpdated}
          </span>
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <div className="flex flex-col gap-4 max-w-[640px] mx-auto">
          {/* Activity stats */}
          <div className="flex items-center gap-4 rounded-lg border border-border bg-card px-4 py-3">
            <div className="flex flex-col items-center flex-1">
              <span className="text-[18px] leading-6 font-semibold text-foreground">
                {group.messages24h}
              </span>
              <span className="text-[10px] leading-3 text-muted-foreground">
                Messages (24h)
              </span>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="flex flex-col items-center flex-1">
              <span className="text-[18px] leading-6 font-semibold text-foreground">
                {group.activeParticipants24h}
              </span>
              <span className="text-[10px] leading-3 text-muted-foreground">
                Active (24h)
              </span>
            </div>
          </div>

          {/* AI Summary */}
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="size-4 text-[#7C3AED]" />
              <span className="text-[13px] leading-4 font-semibold text-foreground">
                Last 24h Summary
              </span>
            </div>
            {summary.summary.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-[13px] leading-5 text-foreground/70 mb-3 last:mb-0"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Key Highlights */}
          <div className="rounded-lg border border-border bg-card p-4">
            <span className="text-[13px] leading-4 font-semibold text-foreground">
              Key Highlights
            </span>
            <div className="flex flex-col gap-2 mt-3">
              {summary.highlights.map((highlight, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="size-1.5 rounded-full bg-[#7C3AED] mt-1.5 shrink-0" />
                  <span className="text-[12px] leading-4 text-foreground/70">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Topics */}
          <div className="flex flex-wrap gap-1.5">
            {summary.topics.map((topic) => (
              <span
                key={topic}
                className="text-[10px] leading-3 font-medium px-2 py-1 rounded-full bg-accent text-muted-foreground"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TelegramView() {
  const [activeGroup, setActiveGroup] = useState<number | null>(null);

  if (activeGroup !== null) {
    return (
      <GroupSummaryView
        group={TELEGRAM_GROUPS[activeGroup]}
        summary={GROUP_SUMMARIES[activeGroup]}
        onBack={() => setActiveGroup(null)}
      />
    );
  }

  return <GroupList onSelect={setActiveGroup} />;
}
