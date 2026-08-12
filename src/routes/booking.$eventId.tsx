import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { useEvent } from "@/lib/queries";
import { useAuth } from "@/lib/auth";
import { createBooking } from "@/lib/bookings";
import { inr } from "@/lib/format";

export const Route = createFileRoute("/booking/$eventId")({
  component: BookingPage,
});

function BookingPage() {
  const { eventId } = Route.useParams();
  const { data: event, isLoading } = useEvent(eventId);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  if (isLoading) {
    return (
      <SiteLayout mesh>
        <Section className="pt-10">
          <div className="shimmer mx-auto h-96 w-full max-w-xl rounded-3xl" />
        </Section>
      </SiteLayout>
    );
  }

  if (!event) {
    return (
      <SiteLayout mesh>
        <Section className="pt-10 text-center">
          <h1 className="text-2xl font-bold">Event not found</h1>
          <Button asChild variant="hero" className="mt-6">
            <Link to="/home">Browse events</Link>
          </Button>
        </Section>
      </SiteLayout>
    );
  }

  const selected = event.tickets.find((t) => t.id === ticketId) ?? event.tickets[0];

  const handleConfirm = async () => {
    if (!user) {
      toast.info("Please log in to book tickets");
      navigate({ to: "/login" });
      return;
    }
    if (!selected) return;
    setSubmitting(true);
    try {
      await createBooking(user.uid, event, selected, quantity);
      toast.success("Booking confirmed — see it in My Tickets");
      navigate({ to: "/tickets" });
    } catch {
      toast.error("Couldn't complete booking — please try again");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteLayout mesh>
      <Section className="pt-10">
        <div className="mx-auto max-w-xl">
          <h1 className="text-2xl font-bold">Book: {event.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {event.date} · {event.time} · {event.venue}, {event.city}
          </p>

          <div className="glass-strong mt-8 rounded-3xl p-6">
            <p className="text-sm font-semibold">Select ticket type</p>
            <div className="mt-3 space-y-3">
              {event.tickets.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTicketId(t.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                    (selected?.id ?? event.tickets[0]?.id) === t.id
                      ? "border-primary bg-primary/10"
                      : "border-border/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{t.name}</p>
                    <p className="font-bold">{inr(t.price)}</p>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{t.perks.join(" · ")}</p>
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm font-semibold">Quantity</p>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-6 text-center font-semibold">{quantity}</span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4">
              <p className="font-semibold">Total</p>
              <p className="text-xl font-bold text-gradient">
                {selected ? inr(selected.price * quantity) : inr(0)}
              </p>
            </div>

            <Button
              variant="hero"
              size="xl"
              className="mt-6 w-full"
              disabled={!selected || submitting}
              onClick={handleConfirm}
            >
              {submitting ? "Confirming…" : "Confirm booking"}
            </Button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" /> Demo checkout — no real payment is processed.
            </p>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
