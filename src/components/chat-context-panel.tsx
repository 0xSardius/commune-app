"use client";

import { Checkbox } from "@/components/ui/checkbox";

const CONTEXTS = ["Dashboard", "Treasury", "Tokens", "Members", "Proposals", "Votes"];

interface ChatContextPanelProps {
  activeTab: string;
  selectedContexts: string[];
  onToggle: (context: string) => void;
}

export function ChatContextPanel({
  activeTab,
  selectedContexts,
  onToggle,
}: ChatContextPanelProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[11px] leading-[14px] font-semibold text-muted-foreground uppercase tracking-wider pb-2 pt-2">
        current Chat Context
      </span>
      <div className="flex flex-col gap-1">
        {CONTEXTS.map((ctx) => {
          const isPageContext = ctx === activeTab;
          const isChecked = isPageContext || selectedContexts.includes(ctx);

          return (
            <label
              key={ctx}
              className="flex items-center gap-1.5 cursor-pointer"
            >
              <Checkbox
                checked={isChecked}
                onCheckedChange={() => {
                  if (!isPageContext) onToggle(ctx);
                }}
                disabled={isPageContext}
              />
              <span className="text-[11px] leading-[14px] text-foreground/70">
                {ctx}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
