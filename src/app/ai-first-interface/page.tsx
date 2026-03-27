"use client";

import { useState } from "react";
import { DashboardNav } from "@/components/dashboard-nav";
import { AIChat } from "@/components/ai-chat";
import { DashboardPanel } from "@/components/dashboard-panel";
import { TreasuryPanel } from "@/components/treasury-panel";
import { MembersPanel } from "@/components/members-panel";
import { ProposalsPanel } from "@/components/proposals-panel";
import { VotesPanel } from "@/components/votes-panel";
import { TokensPanel } from "@/components/tokens-panel";
import { ActivityPanel, ACTIVITY_ITEMS } from "@/components/activity-panel";

const PANELS: Record<string, React.ComponentType> = {
  Dashboard: DashboardPanel,
  Treasury: TreasuryPanel,
  Tokens: TokensPanel,
  Members: MembersPanel,
  Proposals: ProposalsPanel,
  Votes: VotesPanel,
};

export default function AIFirstInterfacePage() {
  const [activeTab, setActiveTab] = useState("Treasury");
  const [activityOpen, setActivityOpen] = useState(false);
  const [readItems, setReadItems] = useState<Set<number>>(new Set());

  const hasUnread = ACTIVITY_ITEMS.some(
    (item, i) => item.defaultUnread && !readItems.has(i)
  );

  function handleTabChange(tab: string) {
    setActiveTab(tab);
    setActivityOpen(false);
  }

  function handleToggleActivity() {
    setActivityOpen((prev) => !prev);
  }

  function handleMarkRead(index: number) {
    setReadItems((prev) => new Set(prev).add(index));
  }

  function handleMarkAllRead() {
    const all = new Set<number>();
    ACTIVITY_ITEMS.forEach((_, i) => all.add(i));
    setReadItems(all);
  }

  function handleActivityNavigate(tab: string, index: number) {
    handleMarkRead(index);
    setActiveTab(tab);
    setActivityOpen(false);
  }

  const Panel = PANELS[activeTab];

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <DashboardNav
        activeTab={activeTab}
        onTabChange={handleTabChange}
        hasUnread={hasUnread}
        activityOpen={activityOpen}
        onToggleActivity={handleToggleActivity}
      />
      <div className="flex flex-1 min-h-0">
        <AIChat activeTab={activeTab} />
        {activityOpen ? (
          <ActivityPanel
            readItems={readItems}
            onMarkRead={handleMarkRead}
            onMarkAllRead={handleMarkAllRead}
            onNavigate={handleActivityNavigate}
          />
        ) : (
          Panel && <Panel />
        )}
      </div>
    </div>
  );
}
