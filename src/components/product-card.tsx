import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { useCartStore } from "@/stores/cart";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);

  return (
    <Link
      to="/products/$id"
      params={{ id: product.id }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-soft transition hover:shadow-elevated"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className={cn(
            "h-full w-full object-cover transition group-hover:scale-[1.03]",
            !product.inStock && "opacity-60",
          )}
        />
        {!product.inStock && (
          <div className="absolute left-2 top-2 rounded-full bg-background/90 px-2 py-0.5 text-[10px] font-semibold">
            Out of stock
          </div>
        )}
        <button
          onClick={(e) => {
            e.preventDefault();
            if (!product.inStock) return;
            add(product);
            toast.success(`Added ${product.name}`);
          }}
          className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elevated transition hover:scale-105 disabled:opacity-40"
          disabled={!product.inStock}
        >
          <Plus className="h-4 w-4" strokeWidth={2.6} />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <div className="text-[11px] uppercase tracking-wide text-muted-foreground">
          {product.category}
        </div>
        <h3 className="line-clamp-2 text-sm font-semibold leading-tight">{product.name}</h3>
        <div className="mt-auto flex items-center justify-between pt-1">
          <span className="text-base font-bold">${product.price}</span>
          <span className="text-[11px] text-muted-foreground">{product.seller}</span>
        </div>
      </div>
    </Link>
  );
}
