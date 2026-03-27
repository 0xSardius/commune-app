import { CheckCircle2, TrendingUp } from "lucide-react";

const CHECKLIST = [
  { label: "Deploy to Solana", done: true },
  { label: "Invite your first member", done: false },
  { label: "Fund the treasury", done: false },
  { label: "Create first proposal", done: false },
  { label: "Set a milestone", done: false },
];

export function QuickStart() {
  return (
    <div className="grid grid-cols-2 gap-5">
      {/* Checklist */}
      <div className="flex flex-col gap-3">
        <h3 className="text-[15px] leading-5 font-semibold text-foreground">
          Quick Start
        </h3>
        <div className="flex flex-col rounded-xl border border-border bg-card">
          {CHECKLIST.map((item, i) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 px-5 py-3.5 ${
                i < CHECKLIST.length - 1 ? "border-b border-border" : ""
              }`}
            >
              {item.done ? (
                <CheckCircle2 className="size-5 text-primary fill-primary stroke-primary-foreground shrink-0" />
              ) : (
                <div className="size-5 rounded-full border border-border shrink-0" />
              )}
              <span
                className={`text-[13px] leading-4 ${
                  item.done ? "text-muted-foreground" : "text-foreground"
                }`}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Treasury Performance */}
      <div className="flex flex-col rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-4 text-muted-foreground" />
            <span className="text-[13px] leading-4 font-semibold text-foreground">
              Treasury Performance
            </span>
          </div>
          <span className="text-[12px] leading-[14px] text-muted-foreground">
            0 SOL
          </span>
        </div>
        {/* Chart placeholder */}
        <div className="flex-1 flex flex-col justify-between min-h-[144px]">
          <div className="flex flex-col gap-4">
            {["$500", "$250", "0"].map((label) => (
              <div key={label} className="flex items-center gap-2">
                <span className="text-[10px] leading-3 text-muted-foreground w-7 text-right">
                  {label}
                </span>
                <div className="flex-1 border-t border-dashed border-border" />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center flex-1 py-4">
            <div className="text-center">
              <p className="text-[12px] leading-4 text-muted-foreground">
                No treasury activity yet
              </p>
              <p className="text-[11px] leading-[14px] text-muted-foreground/30">
                Deposit SOL to get started
              </p>
            </div>
          </div>
          <div className="flex justify-between px-8">
            {["Mar", "Apr", "May", "Jun"].map((month) => (
              <span
                key={month}
                className="text-[10px] leading-3 text-muted-foreground"
              >
                {month}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
