"use client";

import * as React from "react";
import { ChevronDown, ArrowUp } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";

const MODELS = [
  { id: "claude-sonnet-4-5", label: "Claude Sonnet 4.5" },
  { id: "claude-opus-4", label: "Claude Opus 4" },
  { id: "claude-haiku-4-5", label: "Claude Haiku 4.5" },
];

interface CommuneInputProps {
  onSend?: (message: string) => void;
  placeholder?: string;
  showScratchpad?: boolean;
  scratchpadOpen?: boolean;
  onOpenScratchpad?: () => void;
}

export function CommuneInput({
  onSend,
  placeholder = "Message Commune",
  showScratchpad = false,
  scratchpadOpen = false,
  onOpenScratchpad,
}: CommuneInputProps) {
  const [selectedModel, setSelectedModel] = React.useState(MODELS[0].id);
  const [message, setMessage] = React.useState("");

  const selectedLabel =
    MODELS.find((m) => m.id === selectedModel)?.label ?? MODELS[0].label;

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
    <div className={`flex flex-col items-center w-full ${scratchpadOpen ? "max-w-[70%]" : "max-w-[50%]"}`}>
      {showScratchpad && !scratchpadOpen && (
        <div className="flex items-center justify-between w-fit gap-8 rounded-t-lg bg-accent outline-1 outline-border py-[7px] pl-[11px] pr-[7px]">
          <span className="text-[11px] leading-[14px] tracking-[-0.05em] text-foreground/70">
            Open scratchpad to manually edit along with AI
          </span>
          <button
            type="button"
            onClick={onOpenScratchpad}
            className="flex items-center justify-center rounded-[5px] bg-primary px-2.5 py-1.5 text-[11px] leading-4 font-semibold text-primary-foreground shrink-0 cursor-pointer"
          >
            Open Scratchpad
          </button>
        </div>
      )}
      <div className="flex items-center justify-between w-full rounded-lg bg-muted border border-border py-2.5 pl-3 pr-2.5">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 min-w-0 bg-transparent text-[13px] leading-4 tracking-[-0.05em] text-foreground placeholder:text-muted-foreground outline-none"
        />
        <div className="flex items-center gap-3 shrink-0 ml-3">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1.5 cursor-pointer outline-none">
              <span className="text-[11px] leading-3.5 font-light tracking-[-0.05em] text-foreground/70">
                {selectedLabel}
              </span>
              <ChevronDown className="size-2 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={8}>
              <DropdownMenuRadioGroup
                value={selectedModel}
                onValueChange={setSelectedModel}
              >
                {MODELS.map((model) => (
                  <DropdownMenuRadioItem key={model.id} value={model.id}>
                    {model.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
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
    </div>
  );
}
