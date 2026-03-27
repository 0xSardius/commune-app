"use client";

import { AISidebar } from "@/components/ai-sidebar";
import { DashboardNav } from "@/components/dashboard-nav";
import { DashboardCards } from "@/components/dashboard-cards";
import { QuickStart } from "@/components/quick-start";
import { ToolkitModules } from "@/components/toolkit-modules";

export default function NewCommuneDashboard() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <DashboardNav />
      <div className="flex flex-1 min-h-0">
        <AISidebar />
        <main className="flex-1 overflow-y-auto px-5 py-6">
          <div className="flex flex-col gap-6 max-w-[1240px]">
            {/* Welcome header */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-[22px] leading-7 font-semibold text-foreground">
                  Welcome to MyCommune
                </h1>
                <p className="text-[14px] leading-[18px] text-muted-foreground mt-1">
                  Your Commune is live on Solana. Here&apos;s what to do next.
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[13px] leading-4 font-semibold text-foreground">
                  3 / 8
                </span>
                <span className="text-[13px] leading-4 text-muted-foreground">
                  setup complete
                </span>
              </div>
            </div>

            <DashboardCards />
            <QuickStart />
            <ToolkitModules />
          </div>
        </main>
      </div>
    </div>
  );
}
