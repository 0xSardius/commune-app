import {
  ChevronDown,
  List,
  LayoutGrid,
  ArrowUpDown,
  Eye,
  Filter,
  Search,
  Settings,
  MoreHorizontal,
  Plus,
} from "lucide-react";

const MODULES = [
  {
    id: "01",
    name: "Shared Pool",
    description:
      "Configure member contribution rules — amounts, frequency, and tiers",
    type: "Solana Program",
    status: "Active" as const,
  },
  {
    id: "02",
    name: "Spending Rules",
    description:
      "Set thresholds, budgets, categories, and authorisation levels",
    type: "Hybrid",
    status: "Active" as const,
  },
  {
    id: "03",
    name: "Fund Allocation",
    description:
      "Split treasury into designated pots — operations, growth, reserves, emergency",
    type: "Solana Program",
    status: "Setup Required" as const,
  },
  {
    id: "04",
    name: "Revenue Distribution",
    description: "Define how incoming funds are split to members",
    type: "Solana Program",
    status: "Inactive" as const,
  },
  {
    id: "05",
    name: "Multi-Asset Management",
    description:
      "Hold and track different currencies/tokens across chains",
    type: "Hybrid",
    status: "Inactive" as const,
  },
  {
    id: "06",
    name: "Automated Flows",
    description:
      "Set up recurring payments, milestone-triggered releases, and fee calculations",
    type: "Hybrid",
    status: "Inactive" as const,
  },
  {
    id: "07",
    name: "Exit Mechanics",
    description:
      "Define what departing members are owed and how payouts are calculated",
    type: "Solana Program",
    status: "Inactive" as const,
  },
  {
    id: "08",
    name: "Reporting & Audit Trail",
    description:
      "Full history of every inflow, outflow, and authorising decision",
    type: "Off-chain",
    status: "Active" as const,
  },
];

function StatusBadge({ status }: { status: string }) {
  if (status === "Active") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] leading-[14px] font-medium bg-primary text-primary-foreground">
        Active
      </span>
    );
  }
  if (status === "Setup Required") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] leading-[14px] font-medium border border-border text-[#FBBF24]">
        Setup Required
      </span>
    );
  }
  return (
    <span className="text-[11px] leading-[14px] text-muted-foreground">
      Inactive
    </span>
  );
}

function ActionButton({ status }: { status: string }) {
  if (status === "Active") {
    return (
      <button className="flex items-center gap-1 px-2.5 py-1 rounded border border-border text-[11px] leading-[14px] text-foreground/70 cursor-pointer hover:bg-muted">
        <Settings className="size-3" />
        Configure
      </button>
    );
  }
  if (status === "Setup Required") {
    return (
      <button className="flex items-center gap-1 px-2.5 py-1 rounded bg-primary text-primary-foreground text-[11px] leading-[14px] cursor-pointer">
        <Settings className="size-3" />
        Setup
      </button>
    );
  }
  return (
    <button className="flex items-center gap-1 px-2.5 py-1 rounded border border-border text-[11px] leading-[14px] text-foreground/70 cursor-pointer hover:bg-muted">
      <Plus className="size-3" />
      Add
    </button>
  );
}

export function ToolkitModules() {
  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <div>
          <h3 className="text-[15px] leading-5 font-semibold text-foreground">
            Commune Toolkit Modules
          </h3>
          <p className="text-[13px] leading-4 text-muted-foreground mt-1">
            Explore, configure, and activate the building blocks that power your
            Commune
          </p>
        </div>
        <div className="flex items-center gap-2">
          {[
            { label: "Total", value: "54" },
            { label: "Active", value: "17", dot: "bg-primary" },
            { label: "Setup Required", value: "7", dot: "bg-[#FBBF24]" },
            { label: "Toolkits", value: "9" },
          ].map((pill) => (
            <div
              key={pill.label}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-[13px] leading-4 text-foreground/70"
            >
              {pill.dot && (
                <div className={`size-1.5 rounded-full ${pill.dot}`} />
              )}
              {pill.label}
              <span className="font-medium">{pill.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center rounded-lg border border-border overflow-hidden">
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] leading-4 text-foreground bg-card border-r border-border">
            <List className="size-3.5" />
            List
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] leading-4 text-muted-foreground">
            <LayoutGrid className="size-3.5" />
            Grid
          </button>
        </div>
        <div className="flex items-center gap-2">
          {[
            { icon: ArrowUpDown, label: "Sort" },
            { icon: Eye, label: "View" },
            { icon: Filter, label: "Filter" },
          ].map((btn) => (
            <button
              key={btn.label}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-[13px] leading-4 text-foreground/70 cursor-pointer hover:bg-muted"
            >
              <btn.icon className="size-3" />
              {btn.label}
            </button>
          ))}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border">
            <span className="text-[13px] leading-4 text-muted-foreground">
              Search modules...
            </span>
            <Search className="size-3 text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {/* Section header */}
        <div className="flex items-center justify-between px-5 py-3 bg-muted border-b border-border">
          <div className="flex items-center gap-2">
            <ChevronDown className="size-3.5 text-foreground/70" />
            <div className="size-2 rounded-full bg-primary" />
            <span className="text-[13px] leading-[18px] font-semibold text-foreground">
              Treasury & Financial Management
            </span>
            <span className="text-[12px] leading-[14px] text-muted-foreground ml-1">
              8
            </span>
            <span className="text-[12px] leading-[14px] text-muted-foreground">
              3 active
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MoreHorizontal className="size-3.5 text-muted-foreground cursor-pointer" />
            <Plus className="size-3.5 text-muted-foreground cursor-pointer" />
          </div>
        </div>

        {/* Column headers */}
        <div className="grid grid-cols-[50px_220px_1fr_160px_140px_120px] px-5 py-2 border-b border-border text-[11px] leading-[14px] text-muted-foreground">
          <span>#</span>
          <span>Module Name</span>
          <span>Description</span>
          <span>Type</span>
          <span>Status</span>
          <span>Action</span>
        </div>

        {/* Rows */}
        {MODULES.map((mod) => (
          <div
            key={mod.id}
            className="grid grid-cols-[50px_220px_1fr_160px_140px_120px] items-center px-5 py-3 border-b border-border last:border-b-0"
          >
            <span className="text-[13px] leading-4 text-muted-foreground">
              {mod.id}
            </span>
            <span className="text-[13px] leading-4 text-foreground">
              {mod.name}
            </span>
            <span className="text-[13px] leading-4 text-muted-foreground pr-4">
              {mod.description}
            </span>
            <div className="flex items-center gap-1.5">
              <div className="size-2.5 rounded bg-foreground/70" />
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                {mod.type}
              </span>
            </div>
            <StatusBadge status={mod.status} />
            <ActionButton status={mod.status} />
          </div>
        ))}
      </div>
    </div>
  );
}
