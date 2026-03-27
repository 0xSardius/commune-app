"use client";

import {
  Bell,
  Star,
  FileText,
  MessagesSquare,
  Users,
  Landmark,
  Coins,
} from "lucide-react";

export interface ActivityItem {
  title: string;
  description: string;
  tab: string;
  time: string;
  defaultUnread: boolean;
  icon: "vote" | "proposal" | "discussion" | "member" | "treasury" | "token";
}

export const ACTIVITY_ITEMS: ActivityItem[] = [
  {
    title: "New vote started: Infrastructure Upgrade",
    description: "Community vote on upgrading core infrastructure",
    tab: "Votes",
    time: "15min ago",
    defaultUnread: true,
    icon: "vote",
  },
  {
    title: "alice.sol voted For on Q2 Grants",
    description: "Q2 Community Grant Program — 6 of 12 votes cast",
    tab: "Votes",
    time: "30min ago",
    defaultUnread: true,
    icon: "vote",
  },
  {
    title: "New discussion: Revenue Distribution Model",
    description: "Commune-wide discussion on how treasury funds are distributed",
    tab: "Proposals",
    time: "1h ago",
    defaultUnread: true,
    icon: "discussion",
  },
  {
    title: "Proposal passed: Gallery Curation Standards",
    description: "Approved with 9 For, 2 Against — now in execution",
    tab: "Proposals",
    time: "2h ago",
    defaultUnread: false,
    icon: "proposal",
  },
  {
    title: "bob.sol joined the Commune",
    description: "New member — referred by alice.sol",
    tab: "Members",
    time: "3h ago",
    defaultUnread: false,
    icon: "member",
  },
  {
    title: "Treasury received 5 SOL from @carol",
    description: "Member contribution to the main treasury",
    tab: "Treasury",
    time: "4h ago",
    defaultUnread: false,
    icon: "treasury",
  },
  {
    title: "SOLART token up 12% in 24h",
    description: "Trading volume: 340 SOL — 1,247 holders",
    tab: "Tokens",
    time: "5h ago",
    defaultUnread: false,
    icon: "token",
  },
  {
    title: "New discussion: Treasury Spending Limits",
    description: "Commune-wide discussion on per-proposal spending caps",
    tab: "Proposals",
    time: "Yesterday",
    defaultUnread: false,
    icon: "discussion",
  },
];

const ICON_MAP: Record<ActivityItem["icon"], React.ElementType> = {
  vote: Star,
  proposal: FileText,
  discussion: MessagesSquare,
  member: Users,
  treasury: Landmark,
  token: Coins,
};

interface ActivityPanelProps {
  readItems: Set<number>;
  onMarkRead: (index: number) => void;
  onMarkAllRead: () => void;
  onNavigate: (tab: string, index: number) => void;
}

export function ActivityPanel({
  readItems,
  onMarkRead,
  onMarkAllRead,
  onNavigate,
}: ActivityPanelProps) {
  return (
    <div className="w-[650px] shrink-0 h-full overflow-y-auto border-l border-border bg-muted flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <Bell className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Activity
          </span>
        </div>
        <button
          onClick={onMarkAllRead}
          className="text-[11px] leading-[14px] text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
        >
          Mark all as read
        </button>
      </div>

      {/* Activity list */}
      <div className="flex-1 overflow-y-auto">
        {ACTIVITY_ITEMS.map((item, i) => {
          const isUnread = item.defaultUnread && !readItems.has(i);
          const Icon = ICON_MAP[item.icon];

          return (
            <button
              key={i}
              onClick={() => {
                onMarkRead(i);
                onNavigate(item.tab, i);
              }}
              className="flex items-start gap-3 w-full px-5 py-4 text-left border-b border-accent cursor-pointer hover:bg-card transition-colors"
            >
              {/* Unread dot */}
              <div className="w-2 shrink-0 pt-1.5">
                {isUnread && (
                  <div className="size-2 rounded-full bg-[#3B82F6]" />
                )}
              </div>

              {/* Icon */}
              <div className="size-8 shrink-0 rounded-lg bg-card border border-border flex items-center justify-center">
                <Icon className="size-4 text-foreground/70" />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                <span
                  className={`text-[12px] leading-4 ${
                    isUnread
                      ? "font-semibold text-foreground"
                      : "font-medium text-foreground/70"
                  }`}
                >
                  {item.title}
                </span>
                <span className="text-[11px] leading-[14px] text-muted-foreground truncate">
                  {item.description}
                </span>
                <span className="text-[10px] leading-3 text-muted-foreground mt-0.5">
                  {item.time}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
