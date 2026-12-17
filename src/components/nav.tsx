import { Link, useRouterState } from "@tanstack/react-router";
import {
  Home,
  Search,
  MessageCircle,
  CalendarDays,
  User,
  LayoutDashboard,
  ShoppingBag,
  ClipboardList,
  UserCog,
} from "lucide-react";
import { useRoleStore } from "@/stores/role";
import { cn } from "@/lib/utils";

const patientNav = [
  { to: "/", label: "Home", icon: Home, exact: true },
  { to: "/discover", label: "Discover", icon: Search },
  { to: "/messages", label: "Messages", icon: MessageCircle },
  { to: "/bookings", label: "Bookings", icon: CalendarDays },
  { to: "/profile", label: "Profile", icon: User },
];

const proNav = [
  { to: "/pro", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/pro/appointments", label: "Appointments", icon: ClipboardList },
  { to: "/pro/messages", label: "Messages", icon: MessageCircle },
  { to: "/pro/products", label: "Products", icon: ShoppingBag },
  { to: "/pro/account", label: "Account", icon: UserCog },
];

export function BottomNav() {
  const role = useRoleStore((s) => s.role);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const nav = role === "patient" ? patientNav : proNav;

  const isActive = (to: string, exact?: boolean) =>
    exact ? pathname === to : pathname === to || pathname.startsWith(to + "/");

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/90 backdrop-blur-xl md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto flex max-w-lg items-stretch justify-between px-2 py-1.5">
        {nav.map((item) => {
          const active = isActive(item.to, item.exact);
          const Icon = item.icon;
          return (
            <li key={item.to} className="flex-1">
              <Link
                to={item.to}
                className={cn(
                  "flex flex-col items-center gap-0.5 rounded-xl px-2 py-2 transition-colors",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} />
                <span className={cn("text-[10px] font-medium", active && "text-primary")}>
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function SideRail() {
  const role = useRoleStore((s) => s.role);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const nav = role === "patient" ? patientNav : proNav;

  const isActive = (to: string, exact?: boolean) =>
    exact ? pathname === to : pathname === to || pathname.startsWith(to + "/");

  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-card/40 md:flex md:flex-col">
      <div className="flex items-center gap-2 px-6 py-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-bold">
          B
        </div>
        <div>
          <div className="text-base font-semibold leading-tight">Batsiro</div>
          <div className="text-[11px] text-muted-foreground">Utano Hub</div>
        </div>
      </div>
      <ul className="flex flex-col gap-1 px-3">
        {nav.map((item) => {
          const active = isActive(item.to, item.exact);
          const Icon = item.icon;
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 1.8} />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
