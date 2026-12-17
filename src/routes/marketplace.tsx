import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, TopBar } from "@/components/app-shell";
import { SearchBar } from "@/components/search-bar";
import { ProductCard } from "@/components/product-card";
import { products, productCategories } from "@/data/products";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/marketplace")({
  component: Marketplace,
});

function Marketplace() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const list = products.filter((p) => {
    if (cat !== "All" && p.category !== cat) return false;
    if (q && !p.name.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });
  return (
    <AppShell topBar={<TopBar title="Marketplace" />}>
      <div className="mx-auto max-w-5xl px-4 pt-2 md:mx-0 md:px-6">
        <SearchBar value={q} onChange={setQ} placeholder="Search products…" />
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2">
          {productCategories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition",
                cat === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
