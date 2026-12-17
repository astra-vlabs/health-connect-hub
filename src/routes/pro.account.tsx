import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ShieldCheck, ChevronRight, Upload } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/pro/account")({
  component: ProAccount,
});

const availability = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function ProAccount() {
  const [active, setActive] = useState<Record<string, boolean>>({
    Mon: true, Tue: true, Wed: true, Thu: true, Fri: true, Sat: false, Sun: false,
  });
  return (
    <AppShell topBar={<TopBar title="Account" />}>
      <div className="mx-auto max-w-2xl px-4 pt-2 md:mx-0 md:px-6">
        <div className="flex items-center gap-4 rounded-3xl bg-card p-5 shadow-soft">
          <img
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80"
            className="h-16 w-16 rounded-2xl object-cover"
            alt=""
          />
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <div className="text-base font-semibold">Dr. Tendai Moyo</div>
              <ShieldCheck className="h-4 w-4 text-primary" />
            </div>
            <div className="text-xs text-muted-foreground">General Practitioner · Harare</div>
          </div>
          <button className="rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold">
            <Upload className="mr-1 inline h-3 w-3" /> Photo
          </button>
        </div>

        <section className="mt-6 space-y-4 rounded-3xl bg-card p-5 shadow-soft">
          <h2 className="text-sm font-bold">Profile</h2>
          <div>
            <Label>Bio</Label>
            <Input className="mt-1.5 h-12 rounded-xl" defaultValue="Family medicine practitioner…" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>City</Label>
              <Input className="mt-1.5 h-12 rounded-xl" defaultValue="Harare" />
            </div>
            <div>
              <Label>Response time</Label>
              <Input className="mt-1.5 h-12 rounded-xl" defaultValue="under 1 hour" />
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-3xl bg-card p-5 shadow-soft">
          <h2 className="mb-3 text-sm font-bold">Availability</h2>
          <ul className="space-y-2">
            {availability.map((d) => (
              <li key={d} className="flex items-center justify-between">
                <span className="text-sm">{d}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">08:00 — 17:00</span>
                  <Switch
                    checked={active[d]}
                    onCheckedChange={(v) => setActive({ ...active, [d]: v })}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Link
          to="/auth/verify"
          className="mt-6 flex items-center gap-3 rounded-3xl bg-primary/10 p-4 text-sm font-semibold text-primary"
        >
          <ShieldCheck className="h-5 w-5" />
          <span className="flex-1">Manage verification documents</span>
          <ChevronRight className="h-4 w-4" />
        </Link>

        <Button variant="ghost" className="mt-6 w-full text-destructive">
          Sign out
        </Button>
      </div>
    </AppShell>
  );
}
