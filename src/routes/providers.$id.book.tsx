import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, TopBar } from "@/components/app-shell";
import { getProvider } from "@/data/providers";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Home, Video, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/providers/$id/book")({
  loader: ({ params }) => {
    const provider = getProvider(params.id);
    if (!provider) throw notFound();
    return { provider };
  },
  component: BookRoute,
});

const times = ["08:00", "09:30", "10:30", "11:00", "13:00", "14:30", "16:00", "17:30"];

function BookRoute() {
  const { provider } = Route.useLoaderData() as { provider: import("@/data/providers").Provider };
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [service, setService] = useState(provider.services[0]);
  const [mode, setMode] = useState<"physical" | "home" | "online">("physical");
  const [dateIdx, setDateIdx] = useState(0);
  const [time, setTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  if (confirmed) {
    return (
      <AppShell topBar={<TopBar showBack backTo="/bookings" />} hideNav>
        <div className="mx-auto flex min-h-[80vh] max-w-md flex-col items-center justify-center px-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle2 className="h-10 w-10 text-primary" strokeWidth={2.4} />
          </div>
          <h1 className="mt-6 text-2xl font-bold">Booking confirmed</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {provider.name} · {service.name}
            <br />
            {days[dateIdx].toDateString()} at {time}
          </p>
          <div className="mt-8 flex w-full flex-col gap-2">
            <Button
              onClick={() => navigate({ to: "/bookings" })}
              className="h-12 rounded-full"
            >
              View my bookings
            </Button>
            <Link
              to="/"
              className="text-xs font-semibold text-muted-foreground"
            >
              Back home
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell topBar={<TopBar showBack title="Book appointment" />} hideNav>
      <div className="mx-auto max-w-2xl px-4 pb-32 pt-2 md:px-6">
        {/* Progress */}
        <div className="mb-6 flex items-center gap-2">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={cn(
                "h-1.5 flex-1 rounded-full transition",
                step >= n ? "bg-primary" : "bg-muted",
              )}
            />
          ))}
        </div>

        {step === 1 && (
          <section>
            <h2 className="text-lg font-bold">Choose a service</h2>
            <div className="mt-4 space-y-2">
              {provider.services.map((s) => (
                <button
                  key={s.name}
                  onClick={() => setService(s)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-2xl border p-4 text-left transition",
                    service.name === s.name
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card",
                  )}
                >
                  <div>
                    <div className="text-sm font-semibold">{s.name}</div>
                    <div className="text-xs text-muted-foreground">{s.duration}</div>
                  </div>
                  <div className="text-base font-bold">${s.price}</div>
                </button>
              ))}
            </div>
            <h3 className="mt-6 text-sm font-semibold">Consultation type</h3>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <ModeButton icon={User} label="In person" active={mode === "physical"} onClick={() => setMode("physical")} />
              <ModeButton icon={Home} label="Home visit" active={mode === "home"} onClick={() => setMode("home")} disabled={!provider.offersHomeVisit} />
              <ModeButton icon={Video} label="Online" active={mode === "online"} onClick={() => setMode("online")} disabled={!provider.offersOnline} />
            </div>
          </section>
        )}

        {step === 2 && (
          <section>
            <h2 className="text-lg font-bold">Pick a date & time</h2>
            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2">
              {days.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setDateIdx(i)}
                  className={cn(
                    "flex w-16 shrink-0 flex-col items-center rounded-2xl border py-2 text-xs font-semibold transition",
                    dateIdx === i
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground",
                  )}
                >
                  <span className="text-[10px] uppercase opacity-80">
                    {d.toLocaleDateString(undefined, { weekday: "short" })}
                  </span>
                  <span className="text-lg font-bold leading-none">{d.getDate()}</span>
                  <span className="text-[10px] opacity-80">
                    {d.toLocaleDateString(undefined, { month: "short" })}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {times.map((t) => (
                <button
                  key={t}
                  onClick={() => setTime(t)}
                  className={cn(
                    "rounded-full border py-2.5 text-sm font-semibold transition",
                    time === t
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary/40",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === 3 && (
          <section>
            <h2 className="text-lg font-bold">Review & confirm</h2>
            <div className="mt-4 space-y-3 rounded-2xl bg-card p-4 shadow-soft">
              <Row label="Provider" value={provider.name} />
              <Row label="Service" value={service.name} />
              <Row label="Mode" value={mode === "physical" ? "In person" : mode === "home" ? "Home visit" : "Online"} />
              <Row label="Date" value={days[dateIdx].toDateString()} />
              <Row label="Time" value={time ?? "—"} />
              <div className="border-t border-border pt-3">
                <Row label="Total" value={`$${service.price}`} bold />
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              You will not be charged now. Payment happens after the appointment.
            </p>
          </section>
        )}
      </div>

      <div
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-background/95 p-3 backdrop-blur"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-2xl items-center gap-3">
          {step > 1 && (
            <Button variant="outline" className="h-12 rounded-full" onClick={() => setStep(step - 1)}>
              Back
            </Button>
          )}
          <Button
            className="h-12 flex-1 rounded-full text-sm font-semibold"
            disabled={step === 2 && !time}
            onClick={() => {
              if (step < 3) {
                setStep(step + 1);
              } else {
                toast.success("Booking confirmed");
                setConfirmed(true);
              }
            }}
          >
            {step === 3 ? "Confirm booking" : "Continue"}
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

function ModeButton({
  icon: Icon,
  label,
  active,
  onClick,
  disabled,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex flex-col items-center gap-1 rounded-2xl border p-3 text-xs font-semibold transition",
        active
          ? "border-primary bg-primary/5 text-primary"
          : "border-border bg-card text-foreground",
        disabled && "opacity-40",
      )}
    >
      <Icon className="h-5 w-5" />
      {label}
    </button>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn(bold && "text-base font-bold")}>{value}</span>
    </div>
  );
}
