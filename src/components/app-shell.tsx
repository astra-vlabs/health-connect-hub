import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Bell, ShoppingCart, ChevronLeft, ArrowLeftRight } from "lucide-react";
import { BottomNav, SideRail } from "./nav";
import { useRoleStore } from "@/stores/role";
import { useCartStore } from "@/stores/cart";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type TopBarProps = {
  title?: string;
  showBack?: boolean;
  backTo?: string;
  right?: ReactNode;
  transparent?: boolean;
};

export function TopBar({ title, showBack, backTo, right, transparent }: TopBarProps) {
  const role = useRoleStore((s) => s.role);
  const toggle = useRoleStore((s) => s.toggle);
  const cartCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex items-center justify-between gap-2 px-4 py-3",
        transparent
          ? "bg-transparent"
          : "border-b border-border bg-background/90 backdrop-blur-xl",
      )}
      style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {showBack ? (
          <Link
            to={backTo ?? "/"}
            className="-ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-card text-foreground shadow-soft"
          >
            <ChevronLeft className="h-5 w-5" />
          </Link>
        ) : (
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-bold">
              B
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Batsiro</div>
              <div className="text-[10px] text-muted-foreground">Utano Hub</div>
            </div>
          </div>
        )}
        {title && <h1 className="ml-1 truncate text-base font-semibold">{title}</h1>}
      </div>

      <div className="flex items-center gap-1.5">
        {right}
        <button
          onClick={toggle}
          className="hidden sm:flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
          title="Switch role"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          {role === "patient" ? "Patient" : "Professional"}
        </button>
        <Link
          to="/cart"
          className="relative flex h-9 w-9 items-center justify-center rounded-full bg-card hover:bg-muted"
        >
          <ShoppingCart className="h-4.5 w-4.5 h-[18px] w-[18px]" />
          {cartCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
              {cartCount}
            </span>
          )}
        </Link>
        <Link
          to="/notifications"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-card hover:bg-muted"
        >
          <Bell className="h-[18px] w-[18px]" />
        </Link>
      </div>
    </header>
  );
}

type AppShellProps = {
  children: ReactNode;
  topBar?: ReactNode;
  hideNav?: boolean;
};

export function AppShell({ children, topBar, hideNav }: AppShellProps) {
  // Hydration-safe: only mount interactive chrome after hydration.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {!hideNav && <SideRail />}
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        {topBar}
        <main className={cn("flex-1", !hideNav && "pb-24 md:pb-8")}>{children}</main>
        {mounted && !hideNav && <BottomNav />}
      </div>
    </div>
  );
}

export function RoleSwitchFloating() {
  const role = useRoleStore((s) => s.role);
  const toggle = useRoleStore((s) => s.toggle);
  return (
    <Button
      onClick={toggle}
      variant="outline"
      size="sm"
      className="rounded-full text-xs"
    >
      <ArrowLeftRight className="mr-1.5 h-3.5 w-3.5" />
      {role === "patient" ? "Patient" : "Pro"}
    </Button>
  );
}
