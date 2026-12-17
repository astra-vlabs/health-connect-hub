import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { bookings } from "@/data/bookings";
import { conversations } from "@/data/messages";
import { getProvider } from "@/data/providers";
import { CalendarDays, DollarSign, Eye, Star, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pro/")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <AppShell topBar={<TopBar title="Dashboard" />}>
      <div className="mx-auto max-w-5xl px-4 pt-2 md:mx-0 md:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-secondary to-primary p-5 text-primary-foreground shadow-elevated">
          <div className="text-xs opacity-80">This month</div>
          <div className="mt-1 text-3xl font-bold">$1,240</div>
          <div className="mt-1 flex items-center gap-1 text-xs opacity-90">
            <TrendingUp className="h-3.5 w-3.5" /> +18% vs last month
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Kpi icon={CalendarDays} label="Appointments" value="14" hint="This week" />
          <Kpi icon={DollarSign} label="Revenue" value="$420" hint="This week" />
          <Kpi icon={Star} label="Rating" value="4.9" hint="218 reviews" />
          <Kpi icon={Eye} label="Profile views" value="1.2k" hint="This week" />
        </div>

        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold">Weekly trend</h2>
            <span className="text-xs text-muted-foreground">Bookings</span>
          </div>
          <div className="rounded-3xl bg-card p-5 shadow-soft">
            <div className="flex h-32 items-end gap-2">
              {[3, 6, 4, 8, 5, 9, 7].map((v, i) => (
                <div key={i} className="flex-1">
                  <div
                    className="rounded-t-xl bg-primary/80"
                    style={{ height: `${(v / 9) * 100}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-7 text-center text-[10px] text-muted-foreground">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold">Upcoming appointments</h2>
            <Link to="/pro/appointments" className="text-xs font-semibold text-primary">
              View all
            </Link>
          </div>
          <div className="space-y-2">
            {bookings
              .filter((b) => b.status === "upcoming")
              .map((b) => {
                const p = getProvider(b.providerId);
                return (
                  <div key={b.id} className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-soft">
                    <img src={p?.avatar} alt="" className="h-11 w-11 rounded-xl object-cover" />
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{b.service}</div>
                      <div className="text-xs text-muted-foreground">
                        Patient: Rutendo · {new Date(b.date).toDateString()} · {b.timeLabel}
                      </div>
                    </div>
                    <span className={cn("rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary")}>
                      {b.mode}
                    </span>
                  </div>
                );
              })}
          </div>
        </section>

        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold">New messages</h2>
            <Link to="/pro/messages" className="text-xs font-semibold text-primary">
              View all
            </Link>
          </div>
          <div className="divide-y divide-border rounded-2xl bg-card shadow-soft">
            {conversations.slice(0, 3).map((c) => {
              const p = getProvider(c.providerId);
              return (
                <div key={c.id} className="flex items-center gap-3 p-3">
                  <img src={p?.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">Patient message</div>
                    <div className="truncate text-xs text-muted-foreground">{c.lastMessage}</div>
                  </div>
                  <span className="text-[11px] text-muted-foreground">{c.time}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

function Kpi({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-2xl bg-card p-4 shadow-soft">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> {label}
      </div>
      <div className="mt-1 text-xl font-bold">{value}</div>
      <div className="text-[10px] text-muted-foreground">{hint}</div>
    </div>
  );
}
