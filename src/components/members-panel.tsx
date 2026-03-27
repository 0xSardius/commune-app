import {
  Users,
  TrendingUp,
  UserPlus,
  Mail,
} from "lucide-react";

export function MembersPanel() {
  return (
    <div className="w-[650px] shrink-0 h-full overflow-y-auto border-l border-border bg-muted p-5 flex flex-col gap-4">
      {/* Member Count */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Users className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Members
          </span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <div className="text-[32px] leading-10 font-semibold text-foreground">
              12
            </div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="size-3 text-[#059669]" />
              <span className="text-[11px] leading-[14px] text-[#059669] font-medium">
                +3
              </span>
              <span className="text-[11px] leading-[14px] text-muted-foreground">
                this month
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Role Breakdown */}
      <div className="rounded-xl border border-border bg-card p-5">
        <span className="text-[13px] leading-4 font-semibold text-foreground">
          Role Breakdown
        </span>
        <div className="flex h-2 rounded-full overflow-hidden mt-3 mb-3">
          <div className="bg-primary" style={{ width: "17%" }} />
          <div className="bg-foreground/70" style={{ width: "58%" }} />
          <div className="bg-muted-foreground/30" style={{ width: "25%" }} />
        </div>
        <div className="flex flex-col gap-2">
          {[
            { label: "Admins", count: 2, color: "bg-primary" },
            { label: "Contributors", count: 7, color: "bg-foreground/70" },
            { label: "Observers", count: 3, color: "bg-muted-foreground/30" },
          ].map((role) => (
            <div key={role.label} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`size-2 rounded-full ${role.color}`} />
                <span className="text-[12px] leading-4 text-foreground/70">
                  {role.label}
                </span>
              </div>
              <span className="text-[12px] leading-4 font-medium text-foreground">
                {role.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Joins */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-border">
          <UserPlus className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Recent Joins
          </span>
        </div>
        {[
          { name: "@alice", role: "Contributor", date: "Mar 20" },
          { name: "@bob", role: "Contributor", date: "Mar 18" },
          { name: "@carol", role: "Observer", date: "Mar 15" },
          { name: "@dave", role: "Contributor", date: "Mar 12" },
          { name: "@eve", role: "Admin", date: "Mar 10" },
        ].map((member, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-5 py-3 border-b border-accent last:border-b-0"
          >
            <div className="flex items-center gap-3">
              <div className="size-7 rounded-full bg-border" />
              <div className="flex flex-col">
                <span className="text-[12px] leading-4 text-foreground font-medium">
                  {member.name}
                </span>
                <span className="text-[10px] leading-3 text-muted-foreground">
                  {member.role}
                </span>
              </div>
            </div>
            <span className="text-[11px] leading-[14px] text-muted-foreground">
              {member.date}
            </span>
          </div>
        ))}
      </div>

      {/* Invite Status */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Mail className="size-4 text-foreground/70" />
          <span className="text-[13px] leading-4 font-semibold text-foreground">
            Invite Status
          </span>
        </div>
        <div className="flex gap-6">
          <div>
            <div className="text-[20px] leading-6 font-semibold text-foreground">
              3
            </div>
            <span className="text-[11px] leading-[14px] text-muted-foreground">
              Pending invites
            </span>
          </div>
          <div>
            <div className="text-[20px] leading-6 font-semibold text-[#059669]">
              5
            </div>
            <span className="text-[11px] leading-[14px] text-muted-foreground">
              Accepted this month
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
