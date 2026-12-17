import { createFileRoute } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { bookings } from "@/data/bookings";
import { getProvider } from "@/data/providers";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarDays, User } from "lucide-react";

export const Route = createFileRoute("/pro/appointments")({
  component: ProAppointments,
});

function ProAppointments() {
  const upcoming = bookings.filter((b) => b.status === "upcoming");
  const past = bookings.filter((b) => b.status === "past");
  return (
    <AppShell topBar={<TopBar title="Appointments" />}>
      <div className="mx-auto max-w-2xl px-4 pt-2 md:mx-0 md:px-6">
        <Tabs defaultValue="upcoming">
          <TabsList className="w-full">
            <TabsTrigger value="upcoming" className="flex-1">
              Upcoming
            </TabsTrigger>
            <TabsTrigger value="past" className="flex-1">
              Past
            </TabsTrigger>
          </TabsList>
          <TabsContent value="upcoming" className="mt-4 space-y-2">
            {upcoming.map((b) => (
              <Card key={b.id} b={b} />
            ))}
          </TabsContent>
          <TabsContent value="past" className="mt-4 space-y-2">
            {past.map((b) => (
              <Card key={b.id} b={b} />
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}

function Card({ b }: { b: (typeof bookings)[number] }) {
  const p = getProvider(b.providerId);
  return (
    <div className="rounded-2xl bg-card p-4 shadow-soft">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">{b.service}</div>
        <div className="text-sm font-bold">${b.price}</div>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <User className="h-3 w-3" /> Patient: Rutendo
        </span>
        <span className="inline-flex items-center gap-1">
          <CalendarDays className="h-3 w-3" /> {new Date(b.date).toDateString()} · {b.timeLabel}
        </span>
        <span>{p?.name}</span>
      </div>
    </div>
  );
}
