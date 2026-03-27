"use client";

import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Coins,
  Users,
  ArrowRight,
  Wallet,
} from "lucide-react";

type TradeAction = "buy" | "sell" | null;

const TOKENS = [
  {
    name: "SolArtists Collective",
    ticker: "SOLART",
    status: "Graduated" as const,
    price: 0.0024,
    change24h: 12.4,
    marketCap: 2400,
    volume24h: 340,
    treasuryFees: 89.2,
    holders: 1247,
    totalSupply: 1_000_000_000,
    yourHolding: 12500,
    yourValue: 0.03,
    yourPct: 0.5,
    yourPnl: 8.2,
    topHolders: [
      { address: "7xKp...3mFd", amount: "45,000,000", pct: 4.5 },
      { address: "Bq2R...9eNv", amount: "32,100,000", pct: 3.21 },
      { address: "Dm8Y...1kWz", amount: "28,750,000", pct: 2.88 },
      { address: "Fx4L...7pQa", amount: "21,300,000", pct: 2.13 },
      { address: "Hn6T...5cRs", amount: "18,900,000", pct: 1.89 },
    ],
    dividendsEnabled: true,
    lastDistribution: "Mar 22, 2026",
    lastDistributionAmount: "2.4 SOL",
  },
  {
    name: "Gallery Pass",
    ticker: "GPASS",
    status: "Graduated" as const,
    price: 0.0008,
    change24h: -3.1,
    marketCap: 800,
    volume24h: 95,
    treasuryFees: 38.7,
    holders: 583,
    totalSupply: 1_000_000_000,
    yourHolding: 50000,
    yourValue: 0.04,
    yourPct: 0.8,
    yourPnl: -2.1,
    topHolders: [
      { address: "3pKn...8wLm", amount: "62,000,000", pct: 6.2 },
      { address: "Vc1R...4sTb", amount: "41,500,000", pct: 4.15 },
      { address: "Qw7X...2nFa", amount: "29,000,000", pct: 2.9 },
      { address: "Yt3D...6hKp", amount: "22,800,000", pct: 2.28 },
      { address: "Lm9G...0cVe", amount: "17,600,000", pct: 1.76 },
    ],
    dividendsEnabled: false,
    lastDistribution: null,
    lastDistributionAmount: null,
  },
  {
    name: "Grant Fund",
    ticker: "GRANT",
    status: "Bonding Curve" as const,
    price: 0.0001,
    change24h: 45.2,
    marketCap: 120,
    volume24h: 28,
    treasuryFees: 14.6,
    holders: 89,
    totalSupply: 1_000_000_000,
    yourHolding: 200000,
    yourValue: 0.02,
    yourPct: 1.2,
    yourPnl: 22.5,
    topHolders: [
      { address: "Mn4P...9qWz", amount: "85,000,000", pct: 8.5 },
      { address: "Rb2K...3xTn", amount: "52,000,000", pct: 5.2 },
      { address: "Jf8S...1vLa", amount: "38,400,000", pct: 3.84 },
      { address: "Uw6H...4dCr", amount: "25,100,000", pct: 2.51 },
      { address: "Xc0N...7mEg", amount: "19,700,000", pct: 1.97 },
    ],
    dividendsEnabled: false,
    lastDistribution: null,
    lastDistributionAmount: null,
  },
];

const TOTAL_FEES = TOKENS.reduce((sum, t) => sum + t.treasuryFees, 0);

function StatusBadge({ status }: { status: "Graduated" | "Bonding Curve" }) {
  return (
    <span
      className={`text-[10px] leading-3 font-medium px-1.5 py-0.5 rounded ${
        status === "Graduated"
          ? "bg-[#ECFDF5] text-[#059669]"
          : "bg-[#FFFBEB] text-[#D97706]"
      }`}
    >
      {status}
    </span>
  );
}

function PriceChange({ change }: { change: number }) {
  const positive = change >= 0;
  return (
    <div className="flex items-center gap-1">
      {positive ? (
        <TrendingUp className="size-3 text-[#059669]" />
      ) : (
        <TrendingDown className="size-3 text-[#DC2626]" />
      )}
      <span
        className={`text-[11px] leading-[14px] font-medium ${
          positive ? "text-[#059669]" : "text-[#DC2626]"
        }`}
      >
        {positive ? "+" : ""}
        {change}%
      </span>
    </div>
  );
}

/* ── All Tokens View ─────────────────────────────── */

function AllTokensView({
  onSelectToken,
}: {
  onSelectToken: (index: number) => void;
}) {
  return (
    <>
      {/* Treasury Fees card */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Coins className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Total Fees to Treasury
          </span>
        </div>
        <div className="text-[32px] leading-10 font-semibold text-foreground">
          {TOTAL_FEES.toFixed(1)} SOL
        </div>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp className="size-3 text-[#059669]" />
          <span className="text-[11px] leading-[14px] text-[#059669] font-medium">
            +18.3%
          </span>
          <span className="text-[11px] leading-[14px] text-muted-foreground">
            this month
          </span>
        </div>
        <p className="text-[11px] leading-[14px] text-muted-foreground mt-2">
          1% trading fees → Commune Treasury
        </p>
      </div>

      {/* Token List */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Commune Tokens
          </span>
          <span className="text-[11px] leading-[14px] text-muted-foreground">
            {TOKENS.length} tokens
          </span>
        </div>
        {TOKENS.map((token, i) => (
          <div
            key={i}
            onClick={() => onSelectToken(i)}
            className="flex flex-col gap-2 px-5 py-4 border-b border-accent last:border-b-0 cursor-pointer hover:bg-muted transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[13px] leading-4 font-medium text-foreground">
                  {token.name}
                </span>
                <span className="text-[11px] leading-[14px] text-muted-foreground">
                  ${token.ticker}
                </span>
                <StatusBadge status={token.status} />
              </div>
              <PriceChange change={token.change24h} />
            </div>
            <div className="flex items-center gap-4 text-[11px] leading-[14px]">
              <span className="text-muted-foreground">
                Price{" "}
                <span className="text-foreground font-medium">
                  {token.price} SOL
                </span>
              </span>
              <span className="text-muted-foreground">
                MCap{" "}
                <span className="text-foreground font-medium">
                  {token.marketCap.toLocaleString()} SOL
                </span>
              </span>
              <span className="text-muted-foreground">
                24h Vol{" "}
                <span className="text-foreground font-medium">
                  {token.volume24h} SOL
                </span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                Fees → Treasury:{" "}
                <span className="text-[#059669] font-medium">
                  {token.treasuryFees} SOL
                </span>
              </span>
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                {token.holders.toLocaleString()} holders
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Single Token Detail View ────────────────────── */

function TokenDetailView({ token }: { token: (typeof TOKENS)[0] }) {
  const [tradeAction, setTradeAction] = useState<TradeAction>(null);

  return (
    <>
      {/* Token Overview */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            {token.name}
          </span>
          <span className="text-[11px] leading-[14px] text-muted-foreground">
            ${token.ticker}
          </span>
          <StatusBadge status={token.status} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[32px] leading-10 font-semibold text-foreground">
            {token.price} SOL
          </span>
          <PriceChange change={token.change24h} />
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div>
            <div className="text-[11px] leading-[14px] text-muted-foreground">
              Market Cap
            </div>
            <div className="text-[14px] leading-5 font-semibold text-foreground">
              {token.marketCap.toLocaleString()} SOL
            </div>
          </div>
          <div>
            <div className="text-[11px] leading-[14px] text-muted-foreground">
              24h Volume
            </div>
            <div className="text-[14px] leading-5 font-semibold text-foreground">
              {token.volume24h} SOL
            </div>
          </div>
          <div>
            <div className="text-[11px] leading-[14px] text-muted-foreground">
              Total Supply
            </div>
            <div className="text-[14px] leading-5 font-semibold text-foreground">
              {(token.totalSupply / 1_000_000_000).toFixed(0)}B
            </div>
          </div>
        </div>
      </div>

      {/* Your Position */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Wallet className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Your Position
          </span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[18px] leading-6 font-semibold text-foreground">
              {token.yourHolding.toLocaleString()} {token.ticker}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                ≈ {token.yourValue} SOL
              </span>
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                ·
              </span>
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                {token.yourPct}% of supply
              </span>
            </div>
          </div>
          <span
            className={`text-[12px] leading-4 font-medium ${
              token.yourPnl >= 0 ? "text-[#059669]" : "text-[#DC2626]"
            }`}
          >
            {token.yourPnl >= 0 ? "+" : ""}
            {token.yourPnl}% P/L
          </span>
        </div>
        {tradeAction ? (
          <span
            className={`inline-flex text-[11px] leading-[14px] font-medium px-2 py-1 rounded-md ${
              tradeAction === "buy"
                ? "bg-[#ECFDF5] text-[#059669]"
                : "bg-[#FEF2F2] text-[#DC2626]"
            }`}
          >
            {tradeAction === "buy" ? "Buy" : "Sell"} order submitted
          </span>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTradeAction("buy")}
              className="px-4 py-1.5 rounded-md bg-[#059669] text-white text-[11px] leading-[14px] font-semibold cursor-pointer hover:bg-[#047857]"
            >
              Buy
            </button>
            <button
              onClick={() => setTradeAction("sell")}
              className="px-4 py-1.5 rounded-md border border-[#DC2626] text-[#DC2626] text-[11px] leading-[14px] font-semibold cursor-pointer hover:bg-[#FEF2F2]"
            >
              Sell
            </button>
          </div>
        )}
      </div>

      {/* Fees to Treasury */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <ArrowRight className="size-4 text-[#059669]" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Fees to Treasury
          </span>
        </div>
        <div className="text-[24px] leading-8 font-semibold text-[#059669]">
          {token.treasuryFees} SOL
        </div>
        <p className="text-[11px] leading-[14px] text-muted-foreground mt-1 mb-4">
          1% of all trading volume → Commune Treasury
        </p>
        {/* Fee revenue chart */}
        <div className="flex items-end gap-1.5 h-24">
          {[3.2, 5.1, 4.3, 7.8, 6.2, 8.9, 5.5, 9.4, 7.1, 10.2, 8.6, 11.3, 9.8, 12.1].map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
              <div
                className="w-full rounded-sm bg-[#059669]/80"
                style={{ height: `${(val / 12.1) * 100}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2">
          {["Mar 10", "Mar 14", "Mar 18", "Mar 22"].map((label) => (
            <span
              key={label}
              className="text-[10px] leading-3 text-muted-foreground"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Holder Stats */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          <div className="flex items-center gap-2">
            <Users className="size-4 text-foreground/70" />
            <span className="text-[13px] leading-4 font-semibold text-foreground">
              Holders
            </span>
          </div>
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            {token.holders.toLocaleString()}
          </span>
        </div>
        {/* Top holders */}
        <div className="px-5 py-2 border-b border-accent">
          <span className="text-[10px] leading-3 font-medium text-muted-foreground uppercase tracking-wider">
            Top Holders
          </span>
        </div>
        {token.topHolders.map((holder, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-5 py-2.5 border-b border-accent last:border-b-0"
          >
            <div className="flex items-center gap-2">
              <span className="text-[11px] leading-[14px] text-muted-foreground w-4">
                {i + 1}
              </span>
              <span className="text-[11px] leading-[14px] text-foreground font-mono">
                {holder.address}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] leading-[14px] text-foreground/70">
                {holder.amount}
              </span>
              <span className="text-[11px] leading-[14px] text-muted-foreground w-12 text-right">
                {holder.pct}%
              </span>
            </div>
          </div>
        ))}
        {/* Dividends */}
        <div className="px-5 py-3 bg-muted">
          <div className="flex items-center justify-between">
            <span className="text-[11px] leading-[14px] text-muted-foreground">
              Dividends
            </span>
            <span
              className={`text-[10px] leading-3 font-medium px-1.5 py-0.5 rounded ${
                token.dividendsEnabled
                  ? "bg-[#ECFDF5] text-[#059669]"
                  : "bg-accent text-muted-foreground"
              }`}
            >
              {token.dividendsEnabled ? "Enabled" : "Disabled"}
            </span>
          </div>
          {token.dividendsEnabled && token.lastDistribution && (
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] leading-3 text-muted-foreground">
                Last: {token.lastDistribution}
              </span>
              <span className="text-[10px] leading-3 text-muted-foreground">·</span>
              <span className="text-[10px] leading-3 text-[#059669]">
                {token.lastDistributionAmount}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Price Chart */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Price Chart
          </span>
          <div className="flex gap-1">
            {["1H", "24H", "7D", "30D"].map((period, i) => (
              <span
                key={period}
                className={`text-[10px] leading-3 px-2 py-1 rounded cursor-pointer ${
                  i === 2
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground/70"
                }`}
              >
                {period}
              </span>
            ))}
          </div>
        </div>
        {/* SVG line chart */}
        <div className="h-32 w-full">
          <svg viewBox="0 0 400 120" className="w-full h-full" preserveAspectRatio="none">
            {/* Grid lines */}
            {[0, 30, 60, 90].map((y) => (
              <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="currentColor" className="text-border" strokeWidth="0.5" strokeDasharray="4 4" />
            ))}
            {/* Area fill */}
            <path
              d="M0,95 L28,88 L57,82 L85,75 L114,78 L142,65 L171,58 L200,62 L228,50 L257,42 L285,45 L314,35 L342,28 L371,22 L400,15 L400,120 L0,120 Z"
              className="fill-[#059669]/10"
            />
            {/* Line */}
            <path
              d="M0,95 L28,88 L57,82 L85,75 L114,78 L142,65 L171,58 L200,62 L228,50 L257,42 L285,45 L314,35 L342,28 L371,22 L400,15"
              fill="none"
              stroke="#059669"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Current price dot */}
            <circle cx="400" cy="15" r="3" fill="#059669" />
          </svg>
        </div>
        <div className="flex justify-between mt-1">
          {["Mar 17", "Mar 19", "Mar 21", "Mar 23"].map((label) => (
            <span key={label} className="text-[10px] leading-3 text-muted-foreground">
              {label}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

/* ── Main Panel ──────────────────────────────────── */

export function TokensPanel() {
  const [activeToken, setActiveToken] = useState<"all" | number>("all");

  return (
    <div className="w-[650px] shrink-0 h-full overflow-y-auto border-l border-border bg-muted p-5 flex flex-col gap-4">
      {/* Token selector tabs + Propose button */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button
            onClick={() => setActiveToken("all")}
            className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] leading-[14px] cursor-pointer ${
              activeToken === "all"
                ? "bg-primary text-primary-foreground font-medium"
                : "border border-border text-foreground/70 hover:bg-accent"
            }`}
          >
            All Tokens
          </button>
          {TOKENS.map((token, i) => (
            <button
              key={i}
              onClick={() => setActiveToken(i)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] leading-[14px] cursor-pointer ${
                activeToken === i
                  ? "bg-primary text-primary-foreground font-medium"
                  : "border border-border text-foreground/70 hover:bg-accent"
              }`}
            >
              ${token.ticker}
            </button>
          ))}
        </div>
        <button className="shrink-0 px-3 py-1.5 rounded-full border border-primary text-foreground text-[11px] leading-[14px] font-medium cursor-pointer hover:bg-accent">
          Propose New Token
        </button>
      </div>

      {activeToken === "all" ? (
        <AllTokensView onSelectToken={setActiveToken} />
      ) : (
        <TokenDetailView token={TOKENS[activeToken]} />
      )}
    </div>
  );
}
