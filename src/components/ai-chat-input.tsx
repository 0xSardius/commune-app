"use client";

import * as React from "react";
import { ChevronDown, ArrowUp } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";

const CONTEXTS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "treasury", label: "Treasury" },
  { id: "tokens", label: "Tokens" },
  { id: "members", label: "Members" },
  { id: "proposals", label: "Proposals" },
  { id: "votes", label: "Votes" },
];

interface AIChatInputProps {
  onSend?: (message: string) => void;
  pageContext?: string;
}

export function AIChatInput({
  onSend,
  pageContext = "treasury",
}: AIChatInputProps) {
  const [message, setMessage] = React.useState("");
  const [extraContexts, setExtraContexts] = React.useState<string[]>([]);

  const pageCtx = CONTEXTS.find((c) => c.id === pageContext) ?? CONTEXTS[1];

  const allSelected = [pageContext, ...extraContexts.filter((c) => c !== pageContext)];
  const otherContexts = CONTEXTS.filter((c) => c.id !== pageContext);

  function toggleExtra(id: string) {
    setExtraContexts((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  function getLabel() {
    const extras = extraContexts.filter((c) => c !== pageContext);
    if (extras.length === 0) return pageCtx.label;
    if (extras.length === 1) {
      const extra = CONTEXTS.find((c) => c.id === extras[0]);
      return `${pageCtx.label}, ${extra?.label}`;
    }
    return `${pageCtx.label} + ${extras.length} more`;
  }

  function getPlaceholder() {
    if (allSelected.length === 1) {
      return `Ask about ${pageCtx.label.toLowerCase()}...`;
    }
    return "Ask across multiple contexts...";
  }

  function handleSend() {
    const trimmed = message.trim();
    if (!trimmed) return;
    onSend?.(trimmed);
    setMessage("");
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="flex items-center justify-between w-full rounded-lg bg-muted border border-border py-2.5 pl-3 pr-2.5">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={getPlaceholder()}
        className="flex-1 min-w-0 bg-transparent text-[13px] leading-4 tracking-[-0.05em] text-foreground placeholder:text-muted-foreground outline-none"
      />
      <div className="flex items-center gap-3 shrink-0 ml-3">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-1.5 cursor-pointer outline-none">
            <span className="text-[11px] leading-3.5 font-medium tracking-[-0.05em] text-foreground/70">
              {getLabel()}
            </span>
            <ChevronDown className="size-2 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={8} className="w-48">
            <DropdownMenuLabel>Page context</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked disabled>
              {pageCtx.label}
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Add context</DropdownMenuLabel>
            {otherContexts.map((ctx) => (
              <DropdownMenuCheckboxItem
                key={ctx.id}
                checked={extraContexts.includes(ctx.id)}
                onCheckedChange={() => toggleExtra(ctx.id)}
              >
                {ctx.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <button
          type="button"
          onClick={handleSend}
          className="flex items-center justify-center size-[30px] shrink-0 rounded-md bg-primary cursor-pointer"
        >
          <ArrowUp className="size-[18px] text-primary-foreground" />
        </button>
      </div>
    </div>
  );
}
