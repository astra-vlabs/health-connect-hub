import { createFileRoute } from "@tanstack/react-router";
import { AppShell, TopBar } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, ShieldCheck, FileCheck2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/auth/verify")({
  component: Verify,
});

const docs = [
  "Professional license",
  "National ID",
  "Medical council registration",
  "Certificates",
  "Practice number",
  "Profile photo",
];

function Verify() {
  return (
    <AppShell topBar={<TopBar showBack backTo="/" title="Become a professional" />} hideNav>
      <div className="mx-auto max-w-lg px-4 pb-16 pt-2 md:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 p-5">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <h2 className="mt-3 text-lg font-bold">Get verified to accept bookings</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Verified providers earn 3× more bookings and get a trust badge on their profile.
          </p>
        </div>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Application submitted — we'll review in 24 hours (mock)");
          }}
        >
          <div>
            <Label htmlFor="name">Practice name</Label>
            <Input id="name" className="mt-1.5 h-12 rounded-xl" />
          </div>
          <div>
            <Label htmlFor="cat">Category</Label>
            <Input id="cat" className="mt-1.5 h-12 rounded-xl" placeholder="Doctor, Nurse, Pharmacy…" />
          </div>
          <div>
            <Label>Documents</Label>
            <ul className="mt-2 divide-y divide-border rounded-2xl bg-card">
              {docs.map((d) => (
                <li key={d} className="flex items-center justify-between p-3 text-sm">
                  <span className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-muted-foreground" /> {d}
                  </span>
                  <button
                    type="button"
                    onClick={() => toast(`Selected ${d} (mock)`)}
                    className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-semibold"
                  >
                    <Upload className="h-3 w-3" /> Upload
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <Button type="submit" className="h-12 w-full rounded-full">
            Submit for verification
          </Button>
        </form>
      </div>
    </AppShell>
  );
}
