import { Link } from "@tanstack/react-router";
import { Star, MapPin, ShieldCheck, Heart, Clock } from "lucide-react";
import type { Provider } from "@/data/providers";
import { useCartStore } from "@/stores/cart";
import { cn } from "@/lib/utils";

export function RatingStars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 text-sm font-medium", className)}>
      <Star className="h-3.5 w-3.5 fill-foreground text-foreground" />
      {value.toFixed(1)}
    </span>
  );
}

export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary",
        className,
      )}
    >
      <ShieldCheck className="h-3 w-3" strokeWidth={2.5} />
      Verified
    </span>
  );
}

export function ProviderCard({
  provider,
  variant = "vertical",
}: {
  provider: Provider;
  variant?: "vertical" | "horizontal";
}) {
  const favourites = useCartStore((s) => s.favourites);
  const toggleFav = useCartStore((s) => s.toggleFavourite);
  const isFav = favourites.includes(provider.id);

  if (variant === "horizontal") {
    return (
      <Link
        to="/providers/$id"
        params={{ id: provider.id }}
        className="flex gap-3 rounded-2xl bg-card p-3 shadow-soft transition hover:shadow-elevated"
      >
        <img
          src={provider.avatar}
          alt={provider.name}
          className="h-20 w-20 shrink-0 rounded-xl object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="truncate text-sm font-semibold">{provider.name}</h3>
                {provider.verified && <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary" />}
              </div>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">{provider.title}</p>
            </div>
            <RatingStars value={provider.rating} className="text-xs" />
          </div>
          <div className="mt-2 flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {provider.city} · {provider.distanceKm} km
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {provider.responseTime}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs font-semibold">
              from ${provider.priceFrom}
            </span>
            {provider.availableToday && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                Available today
              </span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to="/providers/$id"
      params={{ id: provider.id }}
      className="group flex w-64 shrink-0 flex-col overflow-hidden rounded-2xl bg-card shadow-soft transition hover:shadow-elevated"
    >
      <div className="relative">
        <img
          src={provider.cover}
          alt={provider.name}
          className="h-40 w-full object-cover transition group-hover:scale-[1.02]"
        />
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleFav(provider.id);
          }}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-background/85 backdrop-blur"
        >
          <Heart
            className={cn(
              "h-4 w-4",
              isFav ? "fill-destructive text-destructive" : "text-foreground",
            )}
          />
        </button>
        {provider.verified && (
          <div className="absolute left-2 top-2">
            <VerifiedBadge />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate text-sm font-semibold">{provider.name}</h3>
          <RatingStars value={provider.rating} className="text-xs" />
        </div>
        <p className="truncate text-xs text-muted-foreground">{provider.title}</p>
        <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {provider.city}
          </span>
          <span className="font-semibold text-foreground">from ${provider.priceFrom}</span>
        </div>
      </div>
    </Link>
  );
}
