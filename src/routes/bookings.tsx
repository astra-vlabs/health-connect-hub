import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { bookings } from "@/data/bookings";
import { getProvider } from "@/data/providers";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CalendarDays, MapPin, Video, Home as HomeIcon, User } from "lucide-react";

export const Route = createFileRoute("/bookings")({
  component: BookingsPage,
});

function BookingsPage() {
  const upcoming = bookings.filter((b) => b.status === "upcoming");
  const past = bookings.filter((b) => b.status === "past");
  return (
    <AppShell topBar={<TopBar title="My bookings" />}>
      <div className="mx-auto max-w-2xl px-4 pt-2 md:mx-0 md:px-6">
        <Tabs defaultValue="upcoming">
          <TabsList className="w-full">
            <TabsTrigger value="upcoming" className="flex-1">
              Upcoming ({upcoming.length})
            </TabsTrigger>
            <TabsTrigger value="past" className="flex-1">
              Past ({past.length})
            </TabsTrigger>
          </TabsList>
          <TabsContent value="upcoming" className="mt-4 space-y-3">
            {upcoming.length === 0 ? (
              <EmptyState />
            ) : (
              upcoming.map((b) => <BookingCard key={b.id} booking={b} />)
            )}
          </TabsContent>
          <TabsContent value="past" className="mt-4 space-y-3">
            {past.length === 0 ? <EmptyState /> : past.map((b) => <BookingCard key={b.id} booking={b} past />)}
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}

function BookingCard({
  booking,
  past,
}: {
  booking: (typeof bookings)[number];
  past?: boolean;
}) {
  const p = getProvider(booking.providerId);
  if (!p) return null;
  const ModeIcon = booking.mode === "online" ? Video : booking.mode === "home" ? HomeIcon : User;
  return (
    <Link
      to="/providers/$id"
      params={{ id: p.id }}
      className="flex gap-3 rounded-2xl bg-card p-4 shadow-soft"
    >
      <img src={p.avatar} alt="" className="h-16 w-16 rounded-xl object-cover" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{p.name}</div>
            <div className="truncate text-xs text-muted-foreground">{booking.service}</div>
          </div>
          <div className="text-sm font-bold">${booking.price}</div>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3 w-3" />
            {new Date(booking.date).toDateString()} · {booking.timeLabel}
          </span>
          <span className="inline-flex items-center gap-1">
            <ModeIcon className="h-3 w-3" />
            {booking.mode === "online" ? "Online" : booking.mode === "home" ? "Home visit" : "In person"}
          </span>
          {booking.mode !== "online" && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {p.city}
            </span>
          )}
        </div>
        {!past && (
          <div className="mt-3 flex gap-2">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-semibold text-primary">
              Confirmed
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
      No bookings yet.
      <div className="mt-3">
        <Link to="/discover" className="text-xs font-semibold text-primary">
          Find a provider →
        </Link>
      </div>
    </div>
  );
}
