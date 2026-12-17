import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/auth/sign-in")({
  component: SignIn,
});

function SignIn() {
  return (
    <AppShell topBar={<TopBar showBack backTo="/" />} hideNav>
      <div className="mx-auto max-w-md px-6 pb-12 pt-4">
        <div className="mb-8">
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-primary text-2xl font-bold text-primary-foreground shadow-elevated">
            B
          </div>
          <h1 className="mt-6 text-2xl font-bold">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to book care and manage your appointments.
          </p>
        </div>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Signed in (mock)");
          }}
        >
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" className="mt-1.5 h-12 rounded-xl" />
          </div>
          <div>
            <Label htmlFor="pw">Password</Label>
            <Input id="pw" type="password" placeholder="••••••••" className="mt-1.5 h-12 rounded-xl" />
          </div>
          <Button type="submit" className="h-12 w-full rounded-full">
            Sign in
          </Button>
        </form>
        <div className="mt-6 text-center text-sm text-muted-foreground">
          New here?{" "}
          <Link to="/auth/sign-up" className="font-semibold text-primary">
            Create an account
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
