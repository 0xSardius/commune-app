"use client";

import * as React from "react";
import { CheckCircle2, ChevronDown, ChevronUp, X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

const TOOLKITS = {
  essential: {
    label: "ESSENTIAL",
    description: "Required for all DAOs",
    bulletColor: "bg-primary",
    items: [
      { name: "Treasury & Financial", modules: 8, defaultChecked: true },
      { name: "Decision-Making", modules: 7, defaultChecked: true },
      { name: "Membership & Identity", modules: 7, defaultChecked: true },
    ],
  },
  recommended: {
    label: "RECOMMENDED",
    description: "Based on your mission",
    bulletColor: "bg-[#FBBF24]",
    items: [
      { name: "Reputation & Contributions", modules: 6, defaultChecked: false },
      { name: "Transparency & Legibility", modules: 5, defaultChecked: false },
      { name: "Coordination & Tasks", modules: 6, defaultChecked: false },
    ],
  },
  advanced: {
    label: "ADVANCED",
    description: "Add later as you grow",
    bulletColor: "bg-muted-foreground",
    muted: true,
    items: [
      { name: "Conflict Resolution", modules: 5, defaultChecked: false },
      { name: "Legal & Compliance", modules: 5, defaultChecked: false },
      { name: "Communication", modules: 5, defaultChecked: false },
    ],
  },
} as const;

type ToolkitCategory = keyof typeof TOOLKITS;

interface ScratchpadProps {
  onClose: () => void;
}

export function Scratchpad({ onClose }: ScratchpadProps) {
  const [checkedItems, setCheckedItems] = React.useState<
    Record<string, boolean>
  >(() => {
    const initial: Record<string, boolean> = {};
    for (const category of Object.values(TOOLKITS)) {
      for (const item of category.items) {
        initial[item.name] = item.defaultChecked;
      }
    }
    return initial;
  });

  function toggleItem(name: string) {
    setCheckedItems((prev) => ({ ...prev, [name]: !prev[name] }));
  }

  return (
    <div className="w-[650px] shrink-0 flex flex-col h-full bg-muted border-l border-border">
      {/* Header */}
      <div className="flex flex-col shrink-0 px-5 py-4 gap-3 border-b border-border">
        <div className="flex items-center justify-between w-full">
          <span className="text-[15px] leading-5 font-semibold text-foreground">
            SolArtists Collective
          </span>
          <div className="flex items-center gap-3">
            <span className="text-[12px] leading-4 text-muted-foreground">
              1 of 3 complete
            </span>
            <button
              type="button"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
        <div className="flex w-full gap-1">
          <div className="flex-1 h-1 rounded-[2px] bg-primary" />
          <div className="flex-1 h-1 rounded-[2px] bg-border" />
          <div className="flex-1 h-1 rounded-[2px] bg-border" />
        </div>
      </div>

      {/* Sections */}
      <div className="flex flex-col overflow-y-auto">
        {/* Basic Info */}
        <Collapsible>
          <CollapsibleTrigger className="flex items-center justify-between w-full px-5 py-3.5 border-b border-border cursor-pointer">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="size-[18px] text-foreground fill-foreground stroke-card" />
              <span className="text-[13px] leading-4 font-semibold text-foreground">
                Basic Info
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                5 of 5 fields
              </span>
              <ChevronDown className="size-2.5 text-muted-foreground" />
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent />
        </Collapsible>

        {/* Admins & Roles */}
        <Collapsible>
          <CollapsibleTrigger className="flex items-center justify-between w-full px-5 py-3.5 border-b border-border cursor-pointer">
            <div className="flex items-center gap-2.5">
              <div className="size-[18px] rounded-full border border-border" />
              <span className="text-[13px] leading-4 font-semibold text-foreground">
                Admins & Roles
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] leading-[14px] text-[#FBBF24]">
                Setup required
              </span>
              <ChevronDown className="size-2.5 text-muted-foreground" />
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent />
        </Collapsible>

        {/* Toolkits */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger className="flex items-center justify-between w-full px-5 py-3.5 border-b border-accent bg-card cursor-pointer">
            <div className="flex items-center gap-2.5">
              <div className="size-[18px] rounded-full border border-border" />
              <span className="text-[13px] leading-4 font-semibold text-foreground">
                Toolkits
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                54 modules across 10 categories
              </span>
              <ChevronUp className="size-2.5 text-muted-foreground" />
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent className="px-5 py-4 border-b border-border">
            <div className="flex flex-col gap-5">
              {(
                Object.keys(TOOLKITS) as ToolkitCategory[]
              ).map((key) => {
                const category = TOOLKITS[key];
                const muted = "muted" in category && category.muted;
                return (
                  <div key={key} className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`size-1.5 rounded-full ${category.bulletColor}`}
                      />
                      <span
                        className={`text-[11px] leading-[14px] font-semibold tracking-wide ${muted ? "text-muted-foreground" : "text-foreground"}`}
                      >
                        {category.label}
                      </span>
                      <span
                        className={`text-[11px] leading-[14px] ${muted ? "text-muted-foreground" : "text-muted-foreground"}`}
                      >
                        — {category.description}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      {category.items.map((item) => (
                        <label
                          key={item.name}
                          className="flex items-center justify-between px-4 py-3 rounded-lg border border-border bg-card cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[13px] leading-4 ${muted ? "text-muted-foreground" : "text-foreground"}`}
                            >
                              {item.name}
                            </span>
                            <span
                              className={`text-[11px] leading-[14px] px-2 py-0.5 rounded border border-border ${muted ? "text-muted-foreground" : "text-muted-foreground"}`}
                            >
                              {item.modules} modules
                            </span>
                          </div>
                          <Checkbox
                            checked={checkedItems[item.name]}
                            onCheckedChange={() => toggleItem(item.name)}
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}
