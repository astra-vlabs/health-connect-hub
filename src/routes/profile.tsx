import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { useCartStore } from "@/stores/cart";
import { providers } from "@/data/providers";
import { ProviderCard } from "@/components/provider-card";
import {
  Heart,
  Package,
  Wallet,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const favIds = useCartStore((s) => s.favourites);
  const favs = providers.filter((p) => favIds.includes(p.id)).slice(0, 4);

  return (
    <AppShell topBar={<TopBar title="Profile" />}>
      <div className="mx-auto max-w-2xl px-4 pt-2 md:mx-0 md:px-6">
        <div className="flex items-center gap-4 rounded-3xl bg-card p-5 shadow-soft">
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
            className="h-16 w-16 rounded-2xl object-cover"
            alt=""
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <div className="text-base font-semibold">Rutendo Chibaya</div>
              <ShieldCheck className="h-4 w-4 text-primary" />
            </div>
            <div className="text-xs text-muted-foreground">rutendo@example.com · Harare</div>
          </div>
          <Link
            to="/auth/sign-in"
            className="rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold"
          >
            Edit
          </Link>
        </div>

        {favs.length > 0 && (
          <section className="pt-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-bold">Favourites</h2>
              <Link to="/discover" className="text-xs font-semibold text-primary">
                All
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {favs.map((p) => (
                <ProviderCard key={p.id} provider={p} variant="horizontal" />
              ))}
            </div>
          </section>
        )}

        <section className="mt-6 divide-y divide-border rounded-3xl bg-card shadow-soft">
          <MenuRow icon={Heart} label="Favourites" to="/discover" />
          <MenuRow icon={Package} label="My orders" to="/cart" />
          <MenuRow icon={Wallet} label="Wallet & rewards" />
          <MenuRow icon={Settings} label="Settings" />
          <MenuRow icon={HelpCircle} label="Help & support" />
        </section>

        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-destructive/10 p-3 text-sm font-semibold text-destructive">
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
    </AppShell>
  );
}

function MenuRow({
  icon: Icon,
  label,
  to,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  to?: string;
}) {
  const content = (
    <div className="flex items-center gap-3 p-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted">
        <Icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
      </div>
      <span className="flex-1 text-sm font-medium">{label}</span>
      <ChevronRight className="h-4 w-4 text-muted-foreground" />
    </div>
  );
  return to ? <Link to={to}>{content}</Link> : <button className="w-full text-left">{content}</button>;
}
