import { createFileRoute, Link } from "@tanstack/react-router";
import { Ticket as TicketIcon } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { Section, SectionHeader } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import { useAuth } from "@/lib/auth";
import { useMyBookings, cancelBooking } from "@/lib/bookings";
import { inr } from "@/lib/format";

export const Route = createFileRoute("/tickets")({
  head: () => ({ meta: [{ title: "My Tickets — Glasstix" }] }),
  component: TicketsPage,
});

const statusVariant = {
  pending: "outline",
  "checked-in": "accent",
  cancelled: "coral",
} as const;

function TicketsPage() {
  const { user } = useAuth();
  const { data: bookings = [], isLoading, refetch } = useMyBookings(user?.uid);

  const handleCancel = async (bookingId: string) => {
    try {
      await cancelBooking(bookingId);
      toast.success("Booking cancelled");
      refetch();
    } catch {
      toast.error("Couldn't cancel — please try again");
    }
  };

  if (!user) {
    return (
      <SiteLayout mesh>
        <Section className="pt-10">
          <EmptyState
            icon={<TicketIcon className="h-6 w-6" />}
            title="Log in to see your tickets"
            description="Your bookings are tied to your account."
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

  return (
    <SiteLayout mesh>
      <Section className="pt-10">
        <SectionHeader eyebrow="Your account" title="My Tickets" description="All your bookings, past and upcoming." />
        {isLoading ? (
          <div className="space-y-4">
            {[0, 1].map((i) => (
              <div key={i} className="shimmer h-28 w-full rounded-3xl" />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <EmptyState
            icon={<TicketIcon className="h-6 w-6" />}
            title="No bookings yet"
            description="Once you book an event, it'll show up here with your QR pass."
            action={
              <Button asChild variant="hero">
                <Link to="/home">Browse events</Link>
              </Button>
            }
          />
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="glass flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5">
                <div>
                  <p className="font-bold">{b.eventName}</p>
                  <p className="text-sm text-muted-foreground">
                    {b.ticketTypeName} × {b.quantity} · {inr(b.amount)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={statusVariant[b.checkinStatus]}>{b.checkinStatus}</Badge>
                  {b.checkinStatus === "pending" && (
                    <Button variant="outline" size="sm" onClick={() => handleCancel(b.id)}>
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>
    </SiteLayout>
  );
}
