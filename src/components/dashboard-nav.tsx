import Image from "next/image";
import Link from "next/link";
import {
  LayoutGrid,
  Landmark,
  Coins,
  Users,
  Plus,
  Star,
  Bell,
  ChevronDown,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_ITEMS = [
  { icon: LayoutGrid, label: "Dashboard" },
  { icon: Landmark, label: "Treasury" },
  { icon: Coins, label: "Tokens" },
  { icon: Users, label: "Members" },
  { icon: Plus, label: "Proposals" },
  { icon: Star, label: "Votes" },
];

interface DashboardNavProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  hasUnread?: boolean;
  activityOpen?: boolean;
  onToggleActivity?: () => void;
}

export function DashboardNav({
  activeTab = "Dashboard",
  onTabChange,
  hasUnread = false,
  activityOpen = false,
  onToggleActivity,
}: DashboardNavProps) {
  return (
    <nav className="flex items-center justify-between px-5 py-3 border-b border-border bg-background">
      <Link href="/" className="cursor-pointer hover:opacity-70 transition-opacity shrink-0">
        <Image
          src="/communes-logo.svg"
          alt="Communes"
          width={180}
          height={15}
          className="dark:invert"
        />
      </Link>
      <div className="flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            onClick={() => onTabChange?.(item.label)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] leading-4 cursor-pointer ${
              item.label === activeTab && !activityOpen
                ? "bg-primary text-primary-foreground"
                : "text-foreground/70 hover:bg-accent"
            }`}
          >
            <item.icon className="size-3.5" />
            {item.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <button
          onClick={onToggleActivity}
          className={`relative size-8 flex items-center justify-center rounded-full cursor-pointer transition-colors ${
            activityOpen
              ? "bg-primary text-primary-foreground"
              : "text-foreground/70 hover:bg-accent"
          }`}
        >
          <Bell className="size-4" />
          {hasUnread && (
            <div className="absolute top-1 right-1 size-2 rounded-full bg-[#3B82F6]" />
          )}
        </button>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border cursor-pointer">
          <div className="size-[18px] rounded bg-muted" />
          <span className="text-[13px] leading-4 text-foreground">
            MyCommune
          </span>
          <ChevronDown className="size-2.5 text-muted-foreground" />
        </div>
        <ThemeToggle />
        <div className="w-px h-6 bg-border" />
        <div className="flex items-center gap-2">
          <div className="size-7 rounded-full bg-muted" />
          <div className="flex flex-col">
            <span className="text-[13px] leading-4 text-foreground">You</span>
            <span className="text-[10px] leading-3 text-muted-foreground">Admin</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
