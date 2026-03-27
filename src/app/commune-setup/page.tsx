"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CommuneInput } from "@/components/commune-input";
import { ChatMessages } from "@/components/chat-messages";
import { SetupProgress } from "@/components/setup-progress";
import { Scratchpad } from "@/components/scratchpad";

export default function CommuneSetupPage() {
  const [view, setView] = useState<"setup" | "conversation">("setup");
  const [firstMessage, setFirstMessage] = useState("");
  const [scratchpadOpen, setScratchpadOpen] = useState(false);

  function handleSend(message: string) {
    setFirstMessage(message);
    setView("conversation");
  }

  const header = (
    <header className="flex items-center justify-between w-full shrink-0 px-4 py-4 border-b border-border/10">
      <Link href="/" className="cursor-pointer hover:opacity-70 transition-opacity">
        <Image
          src="/communes-logo.svg"
          alt="Communes"
          width={180}
          height={15}
          priority
          className="dark:invert"
        />
      </Link>
      {view === "conversation" && (
        <div className="flex items-center gap-2">
          <button className="flex items-center justify-center rounded-[4px] px-4 py-2 bg-primary border border-primary text-primary-foreground text-[13px] leading-4">
            Save Commune
          </button>
          <button className="flex items-center justify-center rounded-[4px] px-4 py-2 border border-foreground text-foreground text-[13px] leading-4">
            Exit Setup
          </button>
        </div>
      )}
    </header>
  );

  if (view === "setup") {
    return (
      <div className="flex flex-col min-h-screen">
        {header}
        <main className="flex flex-col items-center justify-center flex-1 px-11 pb-16">
          <div className="flex flex-col items-center gap-3.5 w-full mb-10">
            <h1 className="text-[42px] leading-[52px] font-medium tracking-[-0.05em] text-foreground text-center">
              Let&apos;s get you set up!
            </h1>
            <p className="text-[15px] leading-[18px] tracking-[-0.05em] text-foreground text-center">
              Tell me about your Commune, what is it called and what are you
              trying to achieve?
            </p>
          </div>
          <CommuneInput onSend={handleSend} />
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <div className="flex flex-col flex-1 min-w-0">
        {header}
        <main className="relative flex flex-col items-center justify-end flex-1 px-11 pb-9 gap-10 overflow-hidden">
          {!scratchpadOpen && <SetupProgress />}
          <ChatMessages userFirstMessage={firstMessage} wide={scratchpadOpen} />
          <CommuneInput
            onSend={handleSend}
            placeholder="Your answer..."
            showScratchpad
            scratchpadOpen={scratchpadOpen}
            onOpenScratchpad={() => setScratchpadOpen(true)}
          />
        </main>
      </div>
      {scratchpadOpen && (
        <Scratchpad onClose={() => setScratchpadOpen(false)} />
      )}
    </div>
  );
}
