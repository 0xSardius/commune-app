"use client";

import { useState } from "react";
import { MessageCircle, Users, ArrowLeft } from "lucide-react";

interface Discussion {
  title: string;
  category: "Commune" | string;
  replies: number;
  participants: number;
  lastActivity: string;
  preview: string;
}

const DISCUSSIONS: Discussion[] = [
  {
    title: "Q2 Grant Priorities",
    category: "Commune",
    replies: 23,
    participants: 8,
    lastActivity: "1h ago",
    preview: "We should focus the next round of grants on tooling and infrastructure...",
  },
  {
    title: "Gallery Curation Standards Discussion",
    category: "Gallery Curation",
    replies: 15,
    participants: 6,
    lastActivity: "3h ago",
    preview: "I think we need clearer criteria for what gets featured in the main gallery...",
  },
  {
    title: "Treasury Spending Limits",
    category: "Commune",
    replies: 31,
    participants: 11,
    lastActivity: "Yesterday",
    preview: "The current per-proposal limit of 10 SOL feels too restrictive for larger...",
  },
  {
    title: "New Member Vetting Criteria",
    category: "Member Vetting",
    replies: 9,
    participants: 4,
    lastActivity: "2 days ago",
    preview: "Should we require a portfolio review or just a referral from an existing...",
  },
  {
    title: "Revenue Distribution Model",
    category: "Commune",
    replies: 18,
    participants: 7,
    lastActivity: "3 days ago",
    preview: "With the treasury growing from token fees, we need a clear model for how...",
  },
];

interface ThreadMessage {
  author: string;
  time: string;
  text: string;
}

const THREAD_MESSAGES: ThreadMessage[] = [
  {
    author: "alice.sol",
    time: "1h ago",
    text: "We should focus the next round of grants on tooling and infrastructure. The last round was heavily weighted toward marketing, and we need better developer tools to grow the ecosystem.",
  },
  {
    author: "bob.sol",
    time: "45min ago",
    text: "Agree on tooling. Specifically, I'd love to see grants for open-source dashboard templates that other Communes can fork. That multiplies our impact beyond just our community.",
  },
  {
    author: "carol.sol",
    time: "30min ago",
    text: "Both good points. I'd add that we should reserve at least 20% of the grant pool for community events and education. Onboarding is still our biggest bottleneck.",
  },
  {
    author: "alice.sol",
    time: "15min ago",
    text: "That's fair. Maybe we split it 50% tooling, 30% education/events, 20% open category? We can put this to a vote once we align on the percentages.",
  },
];

function CategoryBadge({ category }: { category: string }) {
  const isCommune = category === "Commune";
  return (
    <span
      className={`text-[10px] leading-3 font-medium px-1.5 py-0.5 rounded ${
        isCommune
          ? "bg-primary text-primary-foreground"
          : "border border-border text-foreground/70"
      }`}
    >
      {isCommune ? "Commune" : `Proposal: ${category}`}
    </span>
  );
}

function DiscussionList({
  onSelect,
}: {
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="flex flex-col">
        {DISCUSSIONS.map((d, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className="flex flex-col gap-2 px-5 py-4 text-left border-b border-accent cursor-pointer hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className="text-[13px] leading-4 font-medium text-foreground">
                {d.title}
              </span>
              <CategoryBadge category={d.category} />
            </div>
            <p className="text-[12px] leading-4 text-muted-foreground line-clamp-1">
              {d.preview}
            </p>
            <div className="flex items-center gap-3 text-[11px] leading-[14px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <MessageCircle className="size-3" />
                {d.replies} replies
              </span>
              <span className="flex items-center gap-1">
                <Users className="size-3" />
                {d.participants}
              </span>
              <span>{d.lastActivity}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ThreadView({
  discussion,
  onBack,
}: {
  discussion: Discussion;
  onBack: () => void;
}) {
  return (
    <div className="flex flex-col h-full">
      {/* Thread header */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-border shrink-0">
        <button
          onClick={onBack}
          className="cursor-pointer hover:bg-accent rounded p-1"
        >
          <ArrowLeft className="size-4 text-foreground/70" />
        </button>
        <div className="flex flex-col">
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            {discussion.title}
          </span>
          <div className="flex items-center gap-2 mt-0.5">
            <CategoryBadge category={discussion.category} />
            <span className="text-[10px] leading-3 text-muted-foreground">
              {discussion.replies} replies · {discussion.participants}{" "}
              participants
            </span>
          </div>
        </div>
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <div className="flex flex-col gap-4 max-w-[640px] mx-auto">
          {THREAD_MESSAGES.map((msg, i) => (
            <div key={i} className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <div className="size-6 rounded-full bg-accent shrink-0" />
                <span className="text-[12px] leading-4 font-semibold text-foreground">
                  {msg.author}
                </span>
                <span className="text-[10px] leading-3 text-muted-foreground">
                  {msg.time}
                </span>
              </div>
              <p className="text-[13px] leading-5 text-foreground/70 pl-8">
                {msg.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DiscussionsView() {
  const [activeDiscussion, setActiveDiscussion] = useState<number | null>(
    null
  );

  if (activeDiscussion !== null) {
    return (
      <ThreadView
        discussion={DISCUSSIONS[activeDiscussion]}
        onBack={() => setActiveDiscussion(null)}
      />
    );
  }

  return <DiscussionList onSelect={setActiveDiscussion} />;
}
