import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, TopBar } from "@/components/app-shell";
import { useCartStore } from "@/stores/cart";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  component: Cart,
});

function Cart() {
  const items = useCartStore((s) => s.items);
  const setQty = useCartStore((s) => s.setQty);
  const remove = useCartStore((s) => s.remove);
  const clear = useCartStore((s) => s.clear);
  const [placed, setPlaced] = useState(false);

  const subtotal = items.reduce((n, i) => n + i.product.price * i.quantity, 0);
  const delivery = subtotal > 0 ? 5 : 0;
  const total = subtotal + delivery;

  if (placed) {
    return (
      <AppShell topBar={<TopBar showBack backTo="/" />} hideNav>
        <div className="mx-auto flex min-h-[80vh] max-w-md flex-col items-center justify-center px-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle2 className="h-10 w-10 text-primary" strokeWidth={2.4} />
          </div>
          <h1 className="mt-6 text-2xl font-bold">Order placed</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            You'll get delivery updates in your notifications.
          </p>
          <Link
            to="/marketplace"
            className="mt-8 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Keep shopping
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell topBar={<TopBar showBack backTo="/marketplace" title="Cart" />} hideNav={items.length === 0 ? false : true}>
      <div className="mx-auto max-w-2xl px-4 pb-32 pt-2 md:px-6">
        {items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
            Your cart is empty.
            <div className="mt-3">
              <Link to="/marketplace" className="text-xs font-semibold text-primary">
                Browse products →
              </Link>
            </div>
          </div>
        ) : (
          <ul className="space-y-3">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex gap-3 rounded-2xl bg-card p-3 shadow-soft">
                <img src={product.image} alt="" className="h-20 w-20 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{product.name}</div>
                      <div className="text-xs text-muted-foreground">{product.seller}</div>
                    </div>
                    <button onClick={() => remove(product.id)} className="text-muted-foreground">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="text-sm font-bold">${product.price * quantity}</div>
                    <div className="flex items-center gap-1 rounded-full bg-muted p-1">
                      <button
                        onClick={() => setQty(product.id, quantity - 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-background"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold">{quantity}</span>
                      <button
                        onClick={() => setQty(product.id, quantity + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-background"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <div className="mt-6 space-y-2 rounded-2xl bg-card p-4 shadow-soft">
            <Row label="Subtotal" value={`$${subtotal}`} />
            <Row label="Delivery" value={`$${delivery}`} />
            <div className="border-t border-border pt-2">
              <Row label="Total" value={`$${total}`} bold />
            </div>
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div
          className="fixed bottom-0 left-0 right-0 z-30 border-t border-border bg-background/95 p-3 backdrop-blur"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <div className="mx-auto flex max-w-2xl gap-3">
            <Button
              variant="outline"
              className="h-12 rounded-full"
              onClick={() => {
                clear();
                toast("Cart cleared");
              }}
            >
              Clear
            </Button>
            <Button
              className="h-12 flex-1 rounded-full"
              onClick={() => {
                clear();
                setPlaced(true);
              }}
            >
              Checkout · ${total}
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={bold ? "text-base font-bold text-foreground" : "font-semibold"}>{value}</span>
    </div>
  );
}
