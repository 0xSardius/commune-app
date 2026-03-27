import { FileText, CheckCircle2, XCircle, Clock } from "lucide-react";

export function ProposalsPanel() {
  return (
    <div className="w-[650px] shrink-0 h-full overflow-y-auto border-l border-border bg-muted p-5 flex flex-col gap-4">
      {/* Proposal Stats */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Proposals
          </span>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total", value: "8", color: "text-foreground" },
            { label: "Active", value: "2", color: "text-[#FBBF24]" },
            { label: "Passed", value: "5", color: "text-[#059669]" },
            { label: "Rejected", value: "1", color: "text-[#DC2626]" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className={`text-[24px] leading-8 font-semibold ${stat.color}`}>
                {stat.value}
              </div>
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Active Proposals */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
          <Clock className="size-4 text-[#FBBF24]" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Active Proposals
          </span>
        </div>
        {[
          {
            title: "Q2 Community Grant Program",
            amount: "8 SOL",
            votes: 7,
            total: 12,
            deadline: "2d remaining",
          },
          {
            title: "Infrastructure Upgrade",
            amount: "3 SOL",
            votes: 4,
            total: 12,
            deadline: "5d remaining",
          },
        ].map((proposal, i) => (
          <div
            key={i}
            className="px-5 py-4 border-b border-accent last:border-b-0"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <span className="text-[13px] leading-4 font-medium text-foreground">
                  {proposal.title}
                </span>
                <div className="text-[11px] leading-[14px] text-muted-foreground mt-0.5">
                  Requesting {proposal.amount}
                </div>
              </div>
              <span className="text-[11px] leading-[14px] text-[#FBBF24] font-medium shrink-0">
                {proposal.deadline}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-accent">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{
                    width: `${(proposal.votes / proposal.total) * 100}%`,
                  }}
                />
              </div>
              <span className="text-[11px] leading-[14px] text-muted-foreground shrink-0">
                {proposal.votes}/{proposal.total} votes
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Decisions */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
          <CheckCircle2 className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Recent Decisions
          </span>
        </div>
        {[
          {
            title: "Gallery Curation Standards",
            outcome: "Passed",
            passed: true,
            date: "Mar 14",
          },
          {
            title: "Onboarding Fee Reduction",
            outcome: "Passed",
            passed: true,
            date: "Mar 10",
          },
          {
            title: "Marketing Budget Increase",
            outcome: "Rejected",
            passed: false,
            date: "Mar 6",
          },
        ].map((decision, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-5 py-3 border-b border-accent last:border-b-0"
          >
            <div className="flex items-center gap-2">
              {decision.passed ? (
                <CheckCircle2 className="size-4 text-[#059669]" />
              ) : (
                <XCircle className="size-4 text-[#DC2626]" />
              )}
              <span className="text-[12px] leading-4 text-foreground">
                {decision.title}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`text-[11px] leading-[14px] font-medium ${
                  decision.passed ? "text-[#059669]" : "text-[#DC2626]"
                }`}
              >
                {decision.outcome}
              </span>
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                {decision.date}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="rounded-xl border border-border bg-card p-5">
        <button className="w-full flex items-center justify-center rounded-[4px] px-4 py-2.5 bg-primary text-primary-foreground text-[13px] leading-4 cursor-pointer">
          Create Proposal
        </button>
      </div>
    </div>
  );
}
