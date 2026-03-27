import { Users, Landmark, Settings2 } from "lucide-react";

export function DashboardCards() {
  return (
    <div className="grid grid-cols-3 gap-5">
      {/* Invite Members */}
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="size-9 rounded-lg bg-accent flex items-center justify-center">
            <Users className="size-[18px] text-foreground/70" />
          </div>
          <span className="text-[24px] leading-[30px] font-semibold text-foreground">
            1
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-[15px] leading-[18px] font-semibold text-foreground">
            Invite Members
          </span>
          <p className="text-[13px] leading-[19px] text-muted-foreground">
            You&apos;re the only one here. Share a link or invite wallets
            directly.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center justify-center rounded-[4px] px-4 py-2 bg-primary text-primary-foreground text-[13px] leading-4">
            Invite
          </button>
          <button className="flex items-center justify-center rounded-[4px] px-4 py-2 border border-primary text-foreground text-[13px] leading-4">
            Copy link
          </button>
        </div>
      </div>

      {/* Fund Treasury */}
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="size-9 rounded-lg bg-accent flex items-center justify-center">
            <Landmark className="size-[18px] text-foreground/70" />
          </div>
          <span className="text-[24px] leading-[30px] font-semibold text-foreground">
            0 SOL
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-[15px] leading-[18px] font-semibold text-foreground">
            Fund Treasury
          </span>
          <p className="text-[13px] leading-[19px] text-muted-foreground">
            Deposit SOL or tokens so your Commune can pay for proposals and
            operations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center justify-center rounded-[4px] px-4 py-2 bg-primary text-primary-foreground text-[13px] leading-4">
            Deposit
          </button>
          <button className="flex items-center justify-center rounded-[4px] px-4 py-2 border border-primary text-foreground text-[13px] leading-4">
            View address
          </button>
        </div>
      </div>

      {/* Activate Toolkits */}
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <div className="size-9 rounded-lg bg-accent flex items-center justify-center">
            <Settings2 className="size-[18px] text-foreground/70" />
          </div>
          <span className="text-[24px] leading-[30px] font-semibold text-foreground">
            3 / 8
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-[15px] leading-[18px] font-semibold text-foreground">
            Activate Toolkits
          </span>
          <p className="text-[13px] leading-[19px] text-muted-foreground">
            5 optional toolkits ready to configure — Reputation, Coordination,
            and more.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center justify-center rounded-[4px] px-4 py-2 bg-primary text-primary-foreground text-[13px] leading-4">
            Configure
          </button>
          <button className="flex items-center justify-center rounded-[4px] px-4 py-2 border border-primary text-foreground text-[13px] leading-4">
            View all
          </button>
        </div>
      </div>
    </div>
  );
}
