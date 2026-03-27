import {
  Wallet,
  TrendingUp,
  ArrowRightLeft,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

export function TreasuryPanel() {
  return (
    <div className="w-[650px] shrink-0 h-full overflow-y-auto border-l border-border bg-muted p-5 flex flex-col gap-4">
      {/* Balance Card */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Wallet className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Treasury Balance
          </span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <div className="text-[32px] leading-10 font-semibold text-foreground">
              60 SOL
            </div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="size-3 text-[#059669]" />
              <span className="text-[11px] leading-[14px] text-[#059669] font-medium">
                +12.5%
              </span>
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                this month
              </span>
            </div>
          </div>
          {/* Sparkline placeholder */}
          <div className="flex items-end gap-0.5 h-10">
            {[30, 45, 35, 55, 40, 60, 50, 65, 55, 70, 60, 75].map((h, i) => (
              <div
                key={i}
                className="w-1.5 rounded-full bg-primary/20"
                style={{ height: `${(h / 75) * 100}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Allocation Card */}
      <div className="rounded-xl border border-border bg-card p-5">
        <span className="text-[13px] leading-4 font-semibold text-foreground">
          Fund Allocation
        </span>
        <div className="flex h-2 rounded-full overflow-hidden mt-3 mb-3">
          <div className="bg-primary" style={{ width: "40%" }} />
          <div className="bg-foreground/70" style={{ width: "30%" }} />
          <div className="bg-muted-foreground" style={{ width: "20%" }} />
          <div className="bg-muted-foreground/30" style={{ width: "10%" }} />
        </div>
        <div className="flex flex-col gap-2">
          {[
            { label: "Operations", amount: "24 SOL", color: "bg-primary" },
            { label: "Growth", amount: "18 SOL", color: "bg-foreground/70" },
            { label: "Reserves", amount: "12 SOL", color: "bg-muted-foreground" },
            { label: "Emergency", amount: "6 SOL", color: "bg-muted-foreground/30" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`size-2 rounded-full ${item.color}`} />
                <span className="text-[12px] leading-4 text-foreground/70">
                  {item.label}
                </span>
              </div>
              <span className="text-[12px] leading-4 font-medium text-foreground">
                {item.amount}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions Card */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
          <ArrowRightLeft className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Recent Activity
          </span>
        </div>
        {[
          {
            desc: "Contribution — @alice",
            time: "2h ago",
            amount: "+5 SOL",
            positive: true,
          },
          {
            desc: "Design grant payout",
            time: "1d ago",
            amount: "-3 SOL",
            positive: false,
          },
          {
            desc: "Contribution — @bob",
            time: "2d ago",
            amount: "+5 SOL",
            positive: true,
          },
          {
            desc: "Infrastructure",
            time: "3d ago",
            amount: "-1.5 SOL",
            positive: false,
          },
        ].map((tx, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-5 py-3 border-b border-accent last:border-b-0"
          >
            <div className="flex items-center gap-3">
              <div
                className={`size-6 rounded-full flex items-center justify-center ${
                  tx.positive ? "bg-[#ECFDF5]" : "bg-[#FEF2F2]"
                }`}
              >
                {tx.positive ? (
                  <ArrowDownRight className="size-3 text-[#059669]" />
                ) : (
                  <ArrowUpRight className="size-3 text-[#DC2626]" />
                )}
              </div>
              <div className="flex flex-col">
                <span className="text-[12px] leading-4 text-foreground">
                  {tx.desc}
                </span>
                <span className="text-[10px] leading-3 text-muted-foreground">
                  {tx.time}
                </span>
              </div>
            </div>
            <span
              className={`text-[12px] leading-4 font-medium ${
                tx.positive ? "text-[#059669]" : "text-[#DC2626]"
              }`}
            >
              {tx.amount}
            </span>
          </div>
        ))}
      </div>

      {/* Pending Actions Card */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
          <Clock className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Pending Actions
          </span>
        </div>
        {[
          {
            title: "Q2 Community Grant — 8 SOL",
            votes: "7/12 votes",
            status: "Voting",
            statusColor: "text-[#FBBF24]",
          },
          {
            title: "Infrastructure Upgrade — 3 SOL",
            votes: "4/12 votes",
            status: "Voting",
            statusColor: "text-[#FBBF24]",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-5 py-3 border-b border-accent last:border-b-0"
          >
            <div className="flex flex-col">
              <span className="text-[12px] leading-4 text-foreground">
                {item.title}
              </span>
              <span className="text-[10px] leading-3 text-muted-foreground">
                {item.votes}
              </span>
            </div>
            <span
              className={`text-[11px] leading-[14px] font-medium ${item.statusColor}`}
            >
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
