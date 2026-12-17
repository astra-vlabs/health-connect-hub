import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { conversations } from "@/data/messages";
import { getProvider } from "@/data/providers";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pro/messages")({
  component: ProMessages,
});

function ProMessages() {
  return (
    <AppShell topBar={<TopBar title="Messages" />}>
      <div className="mx-auto max-w-2xl px-4 pt-2 md:mx-0 md:px-6">
        <ul className="divide-y divide-border rounded-3xl bg-card shadow-soft">
          {conversations.map((c) => {
            const p = getProvider(c.providerId);
            return (
              <li key={c.id}>
                <Link
                  to="/messages/$id"
                  params={{ id: c.id }}
                  className="flex items-center gap-3 p-4"
                >
                  <img src={p?.avatar} alt="" className="h-12 w-12 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="truncate text-sm font-semibold">Patient conversation</span>
                      <span className="text-[11px] text-muted-foreground">{c.time}</span>
                    </div>
                    <p
                      className={cn(
                        "truncate text-xs",
                        c.unread ? "font-semibold text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {c.lastMessage}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </AppShell>
  );
}
