import { DashboardCards } from "@/components/dashboard-cards";
import { QuickStart } from "@/components/quick-start";
import { ToolkitModules } from "@/components/toolkit-modules";

export function DashboardPanel() {
  return (
    <div className="w-[900px] shrink-0 h-full overflow-y-auto border-l border-border bg-muted p-5">
      <div className="flex flex-col gap-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-[18px] leading-6 font-semibold text-foreground">
              Welcome to MyCommune
            </h2>
            <p className="text-[13px] leading-4 text-muted-foreground mt-1">
              Your Commune is live on Solana. Here&apos;s what to do next.
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[12px] leading-4 font-semibold text-foreground">
              3 / 8
            </span>
            <span className="text-[12px] leading-4 text-muted-foreground">
              setup complete
            </span>
          </div>
        </div>
        <DashboardCards />
        <QuickStart />
        <ToolkitModules />
      </div>
    </div>
  );
}
