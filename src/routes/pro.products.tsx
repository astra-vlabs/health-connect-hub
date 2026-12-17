import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, TopBar } from "@/components/app-shell";
import { products as seed } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/pro/products")({
  component: ProProducts,
});

function ProProducts() {
  const [list, setList] = useState(seed.slice(0, 8));
  return (
    <AppShell topBar={<TopBar title="Products" right={<AddButton onAdd={(p) => setList([p, ...list])} />} />}>
      <div className="mx-auto max-w-3xl px-4 pt-2 md:mx-0 md:px-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {list.map((p) => (
            <div key={p.id} className="flex gap-3 rounded-2xl bg-card p-3 shadow-soft">
              <img src={p.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">{p.name}</div>
                <div className="text-xs text-muted-foreground">{p.category}</div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-sm font-bold">${p.price}</span>
                  <button
                    onClick={() => {
                      setList(list.filter((x) => x.id !== p.id));
                      toast("Removed");
                    }}
                    className="text-muted-foreground"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function AddButton({ onAdd }: { onAdd: (p: (typeof seed)[number]) => void }) {
  return (
    <Button
      size="sm"
      className="rounded-full"
      onClick={() => {
        const template = seed[Math.floor(Math.random() * seed.length)];
        onAdd({ ...template, id: `new-${Date.now()}`, name: `New ${template.name}` });
        toast.success("Product added (mock)");
      }}
    >
      <Plus className="mr-1 h-4 w-4" /> Add
    </Button>
  );
}
