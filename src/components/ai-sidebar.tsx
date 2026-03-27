"use client";

import { ArrowRight, Users, Settings2, FileText } from "lucide-react";

const QUICK_ACTIONS = [
  { icon: Users, label: "Invite members" },
  { icon: Settings2, label: "Configure toolkits" },
  { icon: FileText, label: "Write a proposal" },
];

export function AISidebar() {
  return (
    <div className="w-[450px] shrink-0 flex flex-col h-full border-r border-border">
      {/* Empty chat area */}
      <div className="flex-1" />

      {/* AI Assistant section */}
      <div className="px-4 pb-4">
        <div className="rounded-xl border border-border p-4 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="size-[22px] rounded-full bg-primary flex items-center justify-center">
              <ArrowRight className="size-[11px] text-primary-foreground rotate-[-90deg]" />
            </div>
            <span className="text-[13px] leading-4 font-semibold text-foreground">
              AI Assistant
            </span>
          </div>
          <p className="text-[13px] leading-4 text-muted-foreground">
            Ask me anything about setting up or managing your Commune.
          </p>
          <div className="flex flex-col gap-1.5">
            {QUICK_ACTIONS.map((action) => (
              <div
                key={action.label}
                className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border text-[11px] leading-3 text-muted-foreground cursor-pointer hover:bg-muted"
              >
                <action.icon className="size-[10px]" />
                {action.label}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-md border border-border px-3 py-2 mt-1">
            <span className="text-[12px] leading-[14px] text-muted-foreground">
              Ask anything...
            </span>
            <ArrowRight className="size-3 text-muted-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}
