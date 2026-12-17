import { createFileRoute } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { notifications } from "@/data/notifications";
import { Bell, CalendarDays, MessageCircle, Package, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/notifications")({
  component: NotificationsPage,
});

const iconMap = {
  appointment: CalendarDays,
  message: MessageCircle,
  order: Package,
  promo: Sparkles,
  system: Bell,
};

function NotificationsPage() {
  return (
    <AppShell topBar={<TopBar showBack backTo="/" title="Notifications" />} hideNav>
      <div className="mx-auto max-w-2xl px-4 pt-2 md:px-6">
        <ul className="divide-y divide-border rounded-3xl bg-card shadow-soft">
          {notifications.map((n) => {
            const Icon = iconMap[n.kind];
            return (
              <li key={n.id} className={cn("flex gap-3 p-4", !n.read && "bg-primary/[.03]")}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{n.title}</span>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{n.time}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{n.body}</p>
                </div>
                {!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />}
              </li>
            );
          })}
        </ul>
      </div>
    </AppShell>
  );
}
