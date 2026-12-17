import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/auth/sign-up")({
  component: SignUp,
});

function SignUp() {
  return (
    <AppShell topBar={<TopBar showBack backTo="/auth/sign-in" />} hideNav>
      <div className="mx-auto max-w-md px-6 pb-12 pt-4">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Join Batsiro in under a minute.
          </p>
        </div>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Account created (mock)");
          }}
        >
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" className="mt-1.5 h-12 rounded-xl" placeholder="Rutendo Chibaya" />
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" className="mt-1.5 h-12 rounded-xl" placeholder="+263 77 000 0000" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" className="mt-1.5 h-12 rounded-xl" placeholder="you@example.com" />
          </div>
          <div>
            <Label htmlFor="pw">Password</Label>
            <Input id="pw" type="password" className="mt-1.5 h-12 rounded-xl" placeholder="At least 8 characters" />
          </div>
          <Button type="submit" className="h-12 w-full rounded-full">
            Create account
          </Button>
        </form>
        <div className="mt-6 text-center text-sm text-muted-foreground">
          Are you a healthcare professional?{" "}
          <Link to="/auth/verify" className="font-semibold text-primary">
            Get verified
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
