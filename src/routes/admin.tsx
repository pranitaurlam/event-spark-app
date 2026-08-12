import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/empty-state";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth, type Role } from "@/lib/auth";
import { useAllUsers, useAllBookings, setUserRole, verifyOrganizer } from "@/lib/admin";
import { useOrganizers } from "@/lib/queries";
import { inr } from "@/lib/format";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Console — Glasstix" }] }),
  component: AdminPage,
});

function AdminPage() {
  const { user, profile } = useAuth();
  const isAdmin = profile?.role === "admin";
  const { data: users = [], refetch: refetchUsers } = useAllUsers(isAdmin);
  const { data: bookings = [] } = useAllBookings(isAdmin);
  const { data: organizers = [], refetch: refetchOrganizers } = useOrganizers();

  if (!user) {
    return (
      <SiteLayout mesh>
        <Section className="pt-10">
          <EmptyState
            icon={<ShieldAlert className="h-6 w-6" />}
            title="Log in to access the admin console"
            description="Sign in with an admin account."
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

  if (!isAdmin) {
    return (
      <SiteLayout mesh>
        <Section className="pt-10">
          <EmptyState
            icon={<ShieldAlert className="h-6 w-6" />}
            title="Admins only"
            description="Your account doesn't have admin access."
          />
        </Section>
      </SiteLayout>
    );
  }

  const handleRoleChange = async (uid: string, role: Role) => {
    try {
      await setUserRole(uid, role);
      toast.success("Role updated");
      refetchUsers();
    } catch {
      toast.error("Couldn't update role");
    }
  };

  const handleVerify = async (organizerId: string, verified: boolean) => {
    try {
      await verifyOrganizer(organizerId, verified);
      toast.success(verified ? "Organizer verified" : "Verification removed");
      refetchOrganizers();
    } catch {
      toast.error("Couldn't update organizer");
    }
  };

  return (
    <SiteLayout mesh>
      <Section className="pt-10">
        <SectionHeader eyebrow="Admin" title="Platform users" description="Manage roles across the platform." />
        <div className="glass-strong overflow-x-auto rounded-3xl p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase text-muted-foreground">
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Email</th>
                <th className="px-3 py-2">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-border/60">
                  <td className="px-3 py-3 font-medium">{u.name}</td>
                  <td className="px-3 py-3 text-muted-foreground">{u.email}</td>
                  <td className="px-3 py-3">
                    <Select value={u.role} onValueChange={(role) => handleRoleChange(u.id, role as Role)}>
                      <SelectTrigger className="w-36">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="user">User</SelectItem>
                        <SelectItem value="publisher">Publisher</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeader eyebrow="Admin" title="Organizers" description="Verify trusted organizers." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {organizers.map((o) => (
            <div key={o.id} className="glass flex items-center justify-between rounded-2xl p-4">
              <div>
                <p className="font-semibold">{o.name}</p>
                <p className="text-xs text-muted-foreground">{o.events} events</p>
              </div>
              <div className="flex items-center gap-2">
                {o.verified && <Badge variant="accent">Verified</Badge>}
                <Button size="sm" variant="outline" onClick={() => handleVerify(o.id, !o.verified)}>
                  {o.verified ? "Unverify" : "Verify"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeader eyebrow="Admin" title="All bookings" description="Platform-wide booking overview." />
        <div className="glass-strong overflow-x-auto rounded-3xl p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase text-muted-foreground">
                <th className="px-3 py-2">Event</th>
                <th className="px-3 py-2">Ticket</th>
                <th className="px-3 py-2">Amount</th>
                <th className="px-3 py-2">Payment</th>
                <th className="px-3 py-2">Check-in</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-t border-border/60">
                  <td className="px-3 py-3 font-medium">{b.eventName}</td>
                  <td className="px-3 py-3 text-muted-foreground">
                    {b.ticketTypeName} × {b.quantity}
                  </td>
                  <td className="px-3 py-3">{inr(b.amount)}</td>
                  <td className="px-3 py-3">
                    <Badge variant={b.paymentStatus === "paid" ? "accent" : "coral"}>{b.paymentStatus}</Badge>
                  </td>
                  <td className="px-3 py-3">
                    <Badge variant="outline">{b.checkinStatus}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bookings.length === 0 && (
            <p className="py-6 text-center text-sm text-muted-foreground">No bookings on the platform yet.</p>
          )}
        </div>
      </Section>
    </SiteLayout>
  );
}
