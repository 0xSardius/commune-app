"use client";

import { useState } from "react";
import {
  Star,
  TrendingUp,
  Clock,
  Shield,
  CheckCircle2,
  XCircle,
} from "lucide-react";

type VoteChoice = "For" | "Against" | "Abstain";

const ACTIVE_VOTES = [
  {
    title: "Q2 Community Grant Program",
    forVotes: 5,
    againstVotes: 2,
    total: 12,
    timeLeft: "2d 4h left",
  },
  {
    title: "Infrastructure Upgrade",
    forVotes: 3,
    againstVotes: 1,
    total: 12,
    timeLeft: "5d 12h left",
  },
];

export function VotesPanel() {
  const [userVotes, setUserVotes] = useState<Record<number, VoteChoice>>({});

  function handleVote(index: number, choice: VoteChoice) {
    setUserVotes((prev) => ({ ...prev, [index]: choice }));
  }

  return (
    <div className="w-[650px] shrink-0 h-full overflow-y-auto border-l border-border bg-muted p-5 flex flex-col gap-4">
      {/* Voting Summary */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Star className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Voting Summary
          </span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-[24px] leading-8 font-semibold text-foreground">
              47
            </div>
            <span className="text-[11px] leading-[14px] text-muted-foreground">
              Votes cast
            </span>
          </div>
          <div className="text-center">
            <div className="text-[24px] leading-8 font-semibold text-[#059669]">
              78%
            </div>
            <span className="text-[11px] leading-[14px] text-muted-foreground">
              Participation
            </span>
          </div>
          <div className="text-center">
            <div className="text-[24px] leading-8 font-semibold text-foreground">
              5/6
            </div>
            <span className="text-[11px] leading-[14px] text-muted-foreground">
              Quorum met
            </span>
          </div>
        </div>
      </div>

      {/* Active Votes */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
          <Clock className="size-4 text-[#FBBF24]" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Active Votes
          </span>
        </div>
        {ACTIVE_VOTES.map((vote, i) => {
          const choice = userVotes[i];

          return (
            <div
              key={i}
              className="px-5 py-4 border-b border-accent last:border-b-0"
            >
              <div className="flex items-start justify-between mb-2">
                <span className="text-[13px] leading-4 font-medium text-foreground">
                  {vote.title}
                </span>
                <span className="text-[11px] leading-[14px] text-[#FBBF24] font-medium shrink-0">
                  {vote.timeLeft}
                </span>
              </div>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="flex-1 h-1.5 rounded-full bg-accent flex overflow-hidden">
                  <div
                    className="h-full bg-[#059669]"
                    style={{
                      width: `${(vote.forVotes / vote.total) * 100}%`,
                    }}
                  />
                  <div
                    className="h-full bg-[#DC2626]"
                    style={{
                      width: `${(vote.againstVotes / vote.total) * 100}%`,
                    }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 text-[11px] leading-[14px] mb-3">
                <span className="text-[#059669]">
                  {vote.forVotes} For
                </span>
                <span className="text-[#DC2626]">
                  {vote.againstVotes} Against
                </span>
                <span className="text-muted-foreground">
                  {vote.total - vote.forVotes - vote.againstVotes} Pending
                </span>
              </div>
              {choice ? (
                <span
                  className={`inline-flex text-[11px] leading-[14px] font-medium px-2 py-1 rounded-md ${
                    choice === "For"
                      ? "bg-[#ECFDF5] text-[#059669]"
                      : choice === "Against"
                        ? "bg-[#FEF2F2] text-[#DC2626]"
                        : "bg-accent text-muted-foreground"
                  }`}
                >
                  You voted: {choice}
                </span>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleVote(i, "For")}
                    className="px-3 py-1.5 rounded-md bg-[#059669] text-white text-[11px] leading-[14px] font-semibold cursor-pointer hover:bg-[#047857]"
                  >
                    Vote For
                  </button>
                  <button
                    onClick={() => handleVote(i, "Against")}
                    className="px-3 py-1.5 rounded-md border border-[#DC2626] text-[#DC2626] text-[11px] leading-[14px] font-semibold cursor-pointer hover:bg-[#FEF2F2]"
                  >
                    Vote Against
                  </button>
                  <button
                    onClick={() => handleVote(i, "Abstain")}
                    className="px-3 py-1.5 rounded-md border border-border text-muted-foreground text-[11px] leading-[14px] cursor-pointer hover:bg-accent"
                  >
                    Abstain
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Your Voting History */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
          <TrendingUp className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Your Voting History
          </span>
        </div>
        {[
          {
            title: "Gallery Curation Standards",
            yourVote: "For",
            outcome: "Passed",
            passed: true,
          },
          {
            title: "Onboarding Fee Reduction",
            yourVote: "For",
            outcome: "Passed",
            passed: true,
          },
          {
            title: "Marketing Budget Increase",
            yourVote: "Against",
            outcome: "Rejected",
            passed: false,
          },
          {
            title: "New Member Vetting Process",
            yourVote: "For",
            outcome: "Passed",
            passed: true,
          },
        ].map((vote, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-5 py-3 border-b border-accent last:border-b-0"
          >
            <div className="flex items-center gap-2">
              {vote.passed ? (
                <CheckCircle2 className="size-4 text-[#059669]" />
              ) : (
                <XCircle className="size-4 text-[#DC2626]" />
              )}
              <span className="text-[12px] leading-4 text-foreground">
                {vote.title}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`text-[11px] leading-[14px] font-medium px-1.5 py-0.5 rounded ${
                  vote.yourVote === "For"
                    ? "bg-[#ECFDF5] text-[#059669]"
                    : "bg-[#FEF2F2] text-[#DC2626]"
                }`}
              >
                {vote.yourVote}
              </span>
              <span
                className={`text-[11px] leading-[14px] ${
                  vote.passed ? "text-[#059669]" : "text-[#DC2626]"
                }`}
              >
                {vote.outcome}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Governance Model */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Shield className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Governance Model
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-start gap-2">
            <div className="size-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
            <span className="text-[12px] leading-4 text-foreground/70">
              Treasury spending: 1 member, 1 vote (equal weight)
            </span>
          </div>
          <div className="flex items-start gap-2">
            <div className="size-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
            <span className="text-[12px] leading-4 text-foreground/70">
              Gallery curation: weighted by activity score
            </span>
          </div>
          <div className="flex items-start gap-2">
            <div className="size-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
            <span className="text-[12px] leading-4 text-foreground/70">
              Quorum: 50% of members must vote
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
