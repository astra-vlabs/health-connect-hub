import { createFileRoute, notFound } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { getProduct, products, type Product } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { useCartStore } from "@/stores/cart";
import { Button } from "@/components/ui/button";
import { Star, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData, params }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Batsiro` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: `${loaderData.product.name} — Batsiro` },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:image", content: loaderData.product.image },
          { property: "og:url", content: `https://batsiro.astraminds.co.zw/products/${params.id}` },
        ]
      : [{ title: "Product — Batsiro" }, { name: "robots", content: "noindex" }],
  }),
  component: ProductDetail,
});

function ProductDetail() {
  const { product } = Route.useLoaderData() as { product: Product };
  const add = useCartStore((s) => s.add);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  return (
    <AppShell topBar={<TopBar showBack backTo="/marketplace" />} hideNav>
      <div className="mx-auto max-w-3xl px-4 pb-32 pt-2 md:px-6">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-square w-full rounded-3xl bg-muted object-cover"
        />
        <div className="mt-5">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">{product.category}</div>
          <h1 className="mt-1 text-xl font-bold">{product.name}</h1>
          <div className="mt-2 flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-sm">
              <Star className="h-3.5 w-3.5 fill-foreground text-foreground" />
              <span className="font-semibold">{product.rating.toFixed(1)}</span>
              <span className="text-muted-foreground">({product.reviews})</span>
            </span>
            <span className="text-xs text-muted-foreground">by {product.seller}</span>
          </div>
          <div className="mt-4 text-3xl font-bold">${product.price}</div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-6 grid grid-cols-3 gap-2">
            <Perk icon={Truck} label="Fast delivery" />
            <Perk icon={ShieldCheck} label="Verified seller" />
            <Perk icon={RotateCcw} label="Easy returns" />
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-3 text-sm font-bold">Related products</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <div
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-background/95 p-3 backdrop-blur"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div>
            <div className="text-xs text-muted-foreground">Price</div>
            <div className="text-lg font-bold">${product.price}</div>
          </div>
          <Button
            className="h-12 flex-1 rounded-full"
            disabled={!product.inStock}
            onClick={() => {
              add(product);
              toast.success(`Added ${product.name}`);
            }}
          >
            {product.inStock ? "Add to cart" : "Out of stock"}
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

function Perk({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl bg-card p-3 text-center text-xs shadow-soft">
      <Icon className="h-4 w-4 text-primary" />
      {label}
    </div>
  );
}
