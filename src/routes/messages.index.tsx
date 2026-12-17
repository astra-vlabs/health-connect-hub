import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { conversations } from "@/data/messages";
import { getProvider } from "@/data/providers";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/messages/")({
  component: MessagesList,
});

function MessagesList() {
  return (
    <AppShell topBar={<TopBar title="Messages" />}>
      <div className="mx-auto max-w-2xl px-4 pt-2 md:mx-0 md:px-6">
        <ul className="divide-y divide-border rounded-3xl bg-card shadow-soft">
          {conversations.map((c) => {
            const p = getProvider(c.providerId);
            if (!p) return null;
            return (
              <li key={c.id}>
                <Link
                  to="/messages/$id"
                  params={{ id: c.id }}
                  className="flex items-center gap-3 p-4 transition hover:bg-muted/50"
                >
                  <div className="relative">
                    <img src={p.avatar} alt="" className="h-12 w-12 rounded-full object-cover" />
                    {c.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-primary" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-semibold">{p.name}</span>
                      <span className="shrink-0 text-[11px] text-muted-foreground">{c.time}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={cn(
                          "truncate text-xs",
                          c.unread ? "font-semibold text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {c.lastMessage}
                      </p>
                      {c.unread > 0 && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">
                          {c.unread}
                        </span>
                      )}
                    </div>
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
