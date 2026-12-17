import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { getProvider, providers } from "@/data/providers";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import {
  MapPin,
  ShieldCheck,
  Heart,
  Share2,
  MessageCircle,
  Phone,
  Navigation,
  Star,
  Languages,
  BadgeCheck,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCartStore } from "@/stores/cart";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/providers/$id")({
  loader: ({ params }) => {
    const provider = getProvider(params.id);
    if (!provider) throw notFound();
    return { provider };
  },
  head: ({ loaderData, params }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.provider.name} — Batsiro` },
          { name: "description", content: loaderData.provider.bio },
          { property: "og:title", content: `${loaderData.provider.name} on Batsiro` },
          { property: "og:description", content: loaderData.provider.bio },
          { property: "og:image", content: loaderData.provider.cover },
          {
            property: "og:url",
            content: `https://batsiro.astraminds.co.zw/providers/${params.id}`,
          },
        ]
      : [{ title: "Provider — Batsiro" }, { name: "robots", content: "noindex" }],
  }),
  component: ProviderProfile,
});

function ProviderProfile() {
  const { provider } = Route.useLoaderData() as { provider: import("@/data/providers").Provider };
  const favs = useCartStore((s) => s.favourites);
  const toggle = useCartStore((s) => s.toggleFavourite);
  const isFav = favs.includes(provider.id);
  const providerProducts = products.filter((p) => p.seller.toLowerCase().includes(provider.name.split(" ").slice(-1)[0].toLowerCase())).slice(0, 4);

  return (
    <AppShell topBar={<TopBar showBack backTo="/discover" />}>
      <div className="mx-auto max-w-3xl pb-32 md:mx-0 md:pb-8">
        {/* Cover */}
        <div className="relative">
          <img src={provider.cover} alt={provider.name} className="h-56 w-full object-cover md:h-72" />
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button
              onClick={() => toggle(provider.id)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-background/90 shadow-soft backdrop-blur"
            >
              <Heart className={cn("h-4.5 w-4.5 h-[18px] w-[18px]", isFav && "fill-destructive text-destructive")} />
            </button>
            <button
              onClick={() => toast.success("Link copied")}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-background/90 shadow-soft backdrop-blur"
            >
              <Share2 className="h-4.5 w-4.5 h-[18px] w-[18px]" />
            </button>
          </div>
        </div>

        {/* Header card */}
        <div className="relative -mt-8 px-4 md:px-6">
          <div className="rounded-3xl bg-card p-5 shadow-elevated ring-1 ring-border">
            <div className="flex items-start gap-4">
              <img
                src={provider.avatar}
                alt={provider.name}
                className="h-20 w-20 rounded-2xl object-cover ring-4 ring-background"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg font-bold leading-tight">{provider.name}</h1>
                  {provider.verified && (
                    <ShieldCheck className="h-4 w-4 text-primary" strokeWidth={2.5} />
                  )}
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{provider.title}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-foreground text-foreground" />
                    <span className="font-semibold text-foreground">{provider.rating.toFixed(1)}</span>
                    ({provider.reviews})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {provider.city}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {provider.responseTime}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 border-y border-border py-3 text-center">
              <Stat label="Experience" value={`${provider.yearsExperience} yrs`} />
              <Stat label="Appointments" value={`${provider.completedAppointments.toLocaleString()}+`} />
              <Stat label="Languages" value={`${provider.languages.length}`} />
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2">
              <Link
                to="/providers/$id/book"
                params={{ id: provider.id }}
                className="col-span-2 flex h-11 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-soft"
              >
                Book
              </Link>
              <Link
                to="/messages/$id"
                params={{ id: "c1" }}
                className="flex h-11 items-center justify-center rounded-full bg-card ring-1 ring-border"
                title="Chat"
              >
                <MessageCircle className="h-4.5 w-4.5 h-[18px] w-[18px]" />
              </Link>
              <button
                onClick={() => toast("Calling…")}
                className="flex h-11 items-center justify-center rounded-full bg-card ring-1 ring-border"
                title="Call"
              >
                <Phone className="h-4.5 w-4.5 h-[18px] w-[18px]" />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 px-4 md:px-6">
          <Tabs defaultValue="about">
            <TabsList className="w-full">
              <TabsTrigger value="about" className="flex-1">About</TabsTrigger>
              <TabsTrigger value="services" className="flex-1">Services</TabsTrigger>
              <TabsTrigger value="reviews" className="flex-1">Reviews</TabsTrigger>
              <TabsTrigger value="shop" className="flex-1">Shop</TabsTrigger>
            </TabsList>

            <TabsContent value="about" className="space-y-5 pt-5">
              <section>
                <h3 className="mb-2 text-sm font-semibold">Bio</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{provider.bio}</p>
              </section>
              <section>
                <h3 className="mb-2 text-sm font-semibold">Qualifications</h3>
                <ul className="space-y-1.5">
                  {provider.qualifications.map((q) => (
                    <li key={q} className="flex items-center gap-2 text-sm">
                      <BadgeCheck className="h-4 w-4 text-primary" /> {q}
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h3 className="mb-2 text-sm font-semibold">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {provider.languages.map((l) => (
                    <span
                      key={l}
                      className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs"
                    >
                      <Languages className="h-3 w-3" />
                      {l}
                    </span>
                  ))}
                </div>
              </section>
              <section>
                <h3 className="mb-2 text-sm font-semibold">Location</h3>
                <div className="overflow-hidden rounded-2xl border border-border">
                  <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10">
                    <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(0,0,0,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.06)_1px,transparent_1px)] [background-size:24px_24px]" />
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elevated">
                      <MapPin className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3">
                    <div>
                      <div className="text-sm font-medium">{provider.city}, {provider.province}</div>
                      <div className="text-xs text-muted-foreground">{provider.distanceKm} km away</div>
                    </div>
                    <Button size="sm" variant="outline" className="rounded-full" onClick={() => toast("Opening directions…")}>
                      <Navigation className="mr-1 h-3.5 w-3.5" /> Directions
                    </Button>
                  </div>
                </div>
              </section>
              {provider.portfolio.length > 0 && (
                <section>
                  <h3 className="mb-2 text-sm font-semibold">Portfolio</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {provider.portfolio.map((src) => (
                      <img key={src} src={src} alt="" className="aspect-square w-full rounded-2xl object-cover" />
                    ))}
                  </div>
                </section>
              )}
            </TabsContent>

            <TabsContent value="services" className="space-y-3 pt-5">
              {provider.services.map((s) => (
                <div key={s.name} className="flex items-center justify-between rounded-2xl bg-card p-4 shadow-soft">
                  <div>
                    <div className="text-sm font-semibold">{s.name}</div>
                    <div className="text-xs text-muted-foreground">{s.duration}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-base font-bold">${s.price}</div>
                    <Link
                      to="/providers/$id/book"
                      params={{ id: provider.id }}
                      className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="reviews" className="space-y-3 pt-5">
              <div className="rounded-2xl bg-card p-4 text-center shadow-soft">
                <div className="text-4xl font-bold">{provider.rating.toFixed(1)}</div>
                <div className="mt-1 flex justify-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={cn(
                        "h-4 w-4",
                        n <= Math.round(provider.rating)
                          ? "fill-foreground text-foreground"
                          : "text-muted-foreground",
                      )}
                    />
                  ))}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">Based on {provider.reviews} reviews</div>
              </div>
              {provider.reviewList.map((r) => (
                <div key={r.id} className="rounded-2xl bg-card p-4 shadow-soft">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold">{r.author}</div>
                    <div className="text-xs text-muted-foreground">{r.date}</div>
                  </div>
                  <div className="mt-1 flex gap-0.5">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-foreground text-foreground" />
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="shop" className="pt-5">
              {providerProducts.length ? (
                <div className="grid grid-cols-2 gap-3">
                  {providerProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-sm text-muted-foreground">
                  This provider doesn't sell products yet.
                </p>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Sticky bottom CTA on mobile */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div>
            <div className="text-xs text-muted-foreground">From</div>
            <div className="text-lg font-bold">${provider.priceFrom}</div>
          </div>
          <Link
            to="/providers/$id/book"
            params={{ id: provider.id }}
            className="flex h-12 flex-1 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
          >
            Book appointment
          </Link>
        </div>
      </div>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-sm font-bold">{value}</div>
      <div className="text-[11px] text-muted-foreground">{label}</div>
    </div>
  );
}

// keep imports used
void providers;
