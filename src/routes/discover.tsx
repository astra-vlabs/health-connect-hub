import { createFileRoute } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { useMemo, useState } from "react";
import { AppShell, TopBar } from "@/components/app-shell";
import { SearchBar } from "@/components/search-bar";
import { ProviderCard } from "@/components/provider-card";
import { providers } from "@/data/providers";
import { categories } from "@/data/categories";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  category: fallback(z.string(), "").default(""),
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/discover")({
  validateSearch: zodValidator(searchSchema),
  component: Discover,
});

function Discover() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const [q, setQ] = useState(search.q);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [homeOnly, setHomeOnly] = useState(false);
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [availableToday, setAvailableToday] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(200);
  const [minRating, setMinRating] = useState<number>(0);

  const list = useMemo(() => {
    const lq = q.trim().toLowerCase();
    return providers.filter((p) => {
      if (search.category && p.category !== search.category) return false;
      if (lq && !`${p.name} ${p.title} ${p.city}`.toLowerCase().includes(lq)) return false;
      if (verifiedOnly && !p.verified) return false;
      if (homeOnly && !p.offersHomeVisit) return false;
      if (onlineOnly && !p.offersOnline) return false;
      if (availableToday && !p.availableToday) return false;
      if (p.priceFrom > maxPrice) return false;
      if (p.rating < minRating) return false;
      return true;
    });
  }, [q, search.category, verifiedOnly, homeOnly, onlineOnly, availableToday, maxPrice, minRating]);

  return (
    <AppShell topBar={<TopBar title="Discover" />}>
      <div className="mx-auto max-w-5xl px-4 pt-2 md:mx-0 md:px-6">
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <SearchBar value={q} onChange={setQ} placeholder="Search providers…" />
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <button className="flex h-12 w-12 items-center justify-center rounded-full bg-card shadow-soft ring-1 ring-border">
                <SlidersHorizontal className="h-4.5 w-4.5 h-[18px] w-[18px]" />
              </button>
            </SheetTrigger>
            <SheetContent side="bottom" className="rounded-t-3xl">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-4 space-y-6">
                <FilterRow label="Verified only" value={verifiedOnly} onChange={setVerifiedOnly} />
                <FilterRow label="Home visits" value={homeOnly} onChange={setHomeOnly} />
                <FilterRow label="Online consultation" value={onlineOnly} onChange={setOnlineOnly} />
                <FilterRow label="Available today" value={availableToday} onChange={setAvailableToday} />
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium">Max price</span>
                    <span className="text-muted-foreground">${maxPrice}</span>
                  </div>
                  <Slider
                    value={[maxPrice]}
                    onValueChange={(v) => setMaxPrice(v[0])}
                    min={0}
                    max={500}
                    step={5}
                  />
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium">Min rating</span>
                    <span className="text-muted-foreground">{minRating.toFixed(1)}★</span>
                  </div>
                  <Slider
                    value={[minRating]}
                    onValueChange={(v) => setMinRating(v[0])}
                    min={0}
                    max={5}
                    step={0.5}
                  />
                </div>
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => {
                    setVerifiedOnly(false);
                    setHomeOnly(false);
                    setOnlineOnly(false);
                    setAvailableToday(false);
                    setMaxPrice(200);
                    setMinRating(0);
                  }}
                >
                  Reset
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Category chips */}
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => navigate({ search: (p: z.infer<typeof searchSchema>) => ({ ...p, category: "" }) })}
            className={cn(
              "shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition",
              search.category === ""
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:border-primary/40",
            )}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => navigate({ search: (p: z.infer<typeof searchSchema>) => ({ ...p, category: c.id }) })}
              className={cn(
                "shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition",
                search.category === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary/40",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            {list.length} provider{list.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
          {list.map((p) => (
            <ProviderCard key={p.id} provider={p} variant="horizontal" />
          ))}
          {list.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              No providers match your filters.
            </div>
          )}
        </div>
        <div className="h-6" />
      </div>
    </AppShell>
  );
}

function FilterRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium">{label}</span>
      <Switch checked={value} onCheckedChange={onChange} />
    </div>
  );
}
