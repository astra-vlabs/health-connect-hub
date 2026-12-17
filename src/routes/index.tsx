import { createFileRoute, Link } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { AppShell, TopBar } from "@/components/app-shell";
import { SearchBar } from "@/components/search-bar";
import { ProviderCard } from "@/components/provider-card";
import { ProductCard } from "@/components/product-card";
import { categories } from "@/data/categories";
import { providers } from "@/data/providers";
import { products } from "@/data/products";
import { ChevronRight, PhoneCall } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: Home,
});

function CategoryChip({ id, label, icon }: { id: string; label: string; icon: string }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = ((Icons as any)[icon] ?? Icons.Circle) as React.ComponentType<{
    className?: string;
    strokeWidth?: number;
  }>;
  return (
    <Link
      to="/discover"
      search={{ category: id }}
      className="flex w-[74px] shrink-0 flex-col items-center gap-1.5"
    >
      <div
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-2xl bg-card shadow-soft ring-1 ring-border",
        )}
      >
        <Icon className="h-6 w-6 text-primary" strokeWidth={1.9} />
      </div>
      <span className="text-[11px] font-medium text-foreground">{label}</span>
    </Link>
  );
}

function SectionHeader({ title, to }: { title: string; to?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between px-4 md:px-6">
      <h2 className="text-lg font-bold tracking-tight">{title}</h2>
      {to && (
        <Link
          to={to}
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary"
        >
          See all <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

function Home() {
  const nearby = [...providers].sort((a, b) => a.distanceKm - b.distanceKm).slice(0, 6);
  const topRated = [...providers].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const featuredProducts = products.slice(0, 6);

  return (
    <AppShell topBar={<TopBar />}>
      <div className="mx-auto max-w-5xl md:mx-0">
        {/* Greeting */}
        <section className="px-4 pt-2 md:px-6">
          <p className="text-sm text-muted-foreground">Mangwanani 👋</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
            Find the care you need,
            <br />
            <span className="text-primary">right where you are.</span>
          </h1>
        </section>

        {/* Search */}
        <section className="px-4 pt-5 md:px-6">
          <SearchBar asLink />
        </section>

        {/* Emergency banner */}
        <section className="px-4 pt-5 md:px-6">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-destructive/10 p-4 ring-1 ring-destructive/20">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-destructive text-destructive-foreground">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold">Emergency? Call an ambulance</div>
                <div className="text-xs text-muted-foreground">
                  24/7 nationwide response · avg. arrival &lt; 15 min
                </div>
              </div>
            </div>
            <Link
              to="/providers/$id"
              params={{ id: "rapid-response-ambulance" }}
              className="rounded-full bg-destructive px-4 py-2 text-xs font-semibold text-destructive-foreground"
            >
              Call
            </Link>
          </div>
        </section>

        {/* Categories */}
        <section className="pt-6">
          <SectionHeader title="Categories" to="/discover" />
          <div className="no-scrollbar flex gap-1 overflow-x-auto px-4 pb-1 md:px-6">
            {categories.map((c) => (
              <CategoryChip key={c.id} id={c.id} label={c.label} icon={c.icon} />
            ))}
          </div>
        </section>

        {/* Nearby providers */}
        <section className="pt-6">
          <SectionHeader title="Nearby providers" to="/discover" />
          <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-2 md:px-6">
            {nearby.map((p) => (
              <ProviderCard key={p.id} provider={p} />
            ))}
          </div>
        </section>

        {/* Top rated */}
        <section className="pt-6">
          <SectionHeader title="Top rated" to="/discover" />
          <div className="grid grid-cols-1 gap-3 px-4 md:grid-cols-2 md:px-6">
            {topRated.slice(0, 4).map((p) => (
              <ProviderCard key={p.id} provider={p} variant="horizontal" />
            ))}
          </div>
        </section>

        {/* Featured products */}
        <section className="pt-8">
          <SectionHeader title="Marketplace" to="/marketplace" />
          <div className="grid grid-cols-2 gap-3 px-4 md:grid-cols-3 md:px-6">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Promo */}
        <section className="px-4 pt-8 md:px-6">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-secondary p-6 text-primary-foreground shadow-elevated">
            <div className="text-xs font-semibold uppercase tracking-wider opacity-80">
              For Professionals
            </div>
            <h3 className="mt-2 text-xl font-bold">Grow your practice on Batsiro</h3>
            <p className="mt-1 text-sm opacity-90">
              Get verified, receive bookings and sell products to thousands of patients.
            </p>
            <Link
              to="/auth/verify"
              className="mt-4 inline-block rounded-full bg-background px-5 py-2 text-sm font-semibold text-foreground"
            >
              Join as a professional
            </Link>
          </div>
        </section>

        <div className="h-6" />
      </div>
    </AppShell>
  );
}
