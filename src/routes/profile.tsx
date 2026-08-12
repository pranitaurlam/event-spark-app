import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { LayoutDashboard, ShieldCheck, User as UserIcon } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EmptyState } from "@/components/empty-state";
import { useAuth } from "@/lib/auth";
import { becomePublisher, claimAdminWithPasscode } from "@/lib/publisher";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — Glasstix" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, profile } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [claiming, setClaiming] = useState(false);

  if (!user) {
    return (
      <SiteLayout mesh>
        <Section className="pt-10">
          <EmptyState
            icon={<UserIcon className="h-6 w-6" />}
            title="Log in to view your profile"
            description="Sign in to manage your account."
            action={
              <Button asChild variant="hero">
                <Link to="/login">Login</Link>
              </Button>
            }
          />
        </Section>
      </SiteLayout>
    );
  }

  const handleBecomePublisher = async () => {
    setSubmitting(true);
    try {
      await becomePublisher(user.uid, profile?.name ?? user.displayName ?? "New Publisher");
      toast.success("You're now a publisher — head to your dashboard to list events");
    } catch {
      toast.error("Couldn't complete that — please try again");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClaimAdmin = async () => {
    setClaiming(true);
    try {
      await claimAdminWithPasscode(user.uid, passcode);
      toast.success("Admin access granted");
      setPasscode("");
    } catch {
      toast.error("Incorrect passcode");
    } finally {
      setClaiming(false);
    }
  };

  return (
    <SiteLayout mesh>
      <Section className="pt-10">
        <SectionHeader eyebrow="Your account" title="Profile" />
        <div className="glass-strong mx-auto max-w-lg rounded-3xl p-6">
          <p className="text-sm text-muted-foreground">Name</p>
          <p className="font-semibold">{profile?.name ?? user.displayName ?? "—"}</p>
          <p className="mt-4 text-sm text-muted-foreground">Email</p>
          <p className="font-semibold">{profile?.email ?? user.email}</p>
          <p className="mt-4 text-sm text-muted-foreground">Role</p>
          <p className="font-semibold capitalize">{profile?.role ?? "user"}</p>

          <div className="mt-6 flex flex-col gap-3 border-t border-border/60 pt-6">
            {profile?.role === "user" && (
              <Button variant="hero" onClick={handleBecomePublisher} disabled={submitting}>
                {submitting ? "Setting up…" : "Become a Publisher"}
              </Button>
            )}
            {(profile?.role === "publisher" || profile?.role === "admin") && (
              <Button asChild variant="hero">
                <Link to="/publisher">
                  <LayoutDashboard className="h-4 w-4" /> Publisher dashboard
                </Link>
              </Button>
            )}
            {profile?.role === "admin" && (
              <Button asChild variant="outline">
                <Link to="/admin">
                  <ShieldCheck className="h-4 w-4" /> Admin console
                </Link>
              </Button>
            )}
          </div>

          {profile && profile.role !== "admin" && (
            <div className="mt-6 border-t border-border/60 pt-6">
              <Label htmlFor="admin-passcode">Have an admin access code?</Label>
              <div className="mt-2 flex gap-2">
                <Input
                  id="admin-passcode"
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode"
                />
                <Button
                  variant="outline"
                  onClick={handleClaimAdmin}
                  disabled={claiming || !passcode}
                >
                  {claiming ? "Checking…" : "Unlock"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </Section>
    </SiteLayout>
  );
}
