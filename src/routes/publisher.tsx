import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarPlus, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/empty-state";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@/lib/auth";
import { usePublisherEvents } from "@/lib/queries";
import { useEventBookings, checkInBooking } from "@/lib/bookings";
import { createEvent } from "@/lib/publisher";
import { inr } from "@/lib/format";

export const Route = createFileRoute("/publisher")({
  head: () => ({ meta: [{ title: "Publisher Dashboard — Glasstix" }] }),
  component: PublisherPage,
});

const schema = z.object({
  name: z.string().min(3, "Enter an event name"),
  tagline: z.string().min(1, "Enter a short tagline"),
  banner: z.string().url("Enter a valid image URL"),
  category: z.string().min(1, "Enter a category"),
  date: z.string().min(1, "Enter a date"),
  time: z.string().min(1, "Enter a time"),
  venue: z.string().min(1, "Enter a venue"),
  city: z.string().min(1, "Enter a city"),
  price: z.coerce.number().min(0, "Price must be 0 or more"),
  about: z.string().min(1, "Describe the event"),
});

function PublisherPage() {
  const { user, profile } = useAuth();
  const [open, setOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const { data: events = [], isLoading, refetch: refetchEvents } = usePublisherEvents(user?.uid);
  const { data: bookings = [], refetch: refetchBookings } = useEventBookings(selectedEventId ?? undefined);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", tagline: "", banner: "", category: "", date: "", time: "", venue: "", city: "", price: 0, about: "" },
  });

  if (!user) {
    return (
      <SiteLayout mesh>
        <Section className="pt-10">
          <EmptyState
            icon={<ShieldAlert className="h-6 w-6" />}
            title="Log in to access the publisher dashboard"
            description="Sign in to manage your events."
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

  if (profile && profile.role !== "publisher" && profile.role !== "admin") {
    return (
      <SiteLayout mesh>
        <Section className="pt-10">
          <EmptyState
            icon={<ShieldAlert className="h-6 w-6" />}
            title="You're not a publisher yet"
            description="Become a publisher from your profile to list events."
            action={
              <Button asChild variant="hero">
                <Link to="/profile">Go to profile</Link>
              </Button>
            }
          />
        </Section>
      </SiteLayout>
    );
  }

  const handleCreate = form.handleSubmit(async (values) => {
    const id = `${values.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}-${Date.now()}`;
    try {
      await createEvent(user.uid, {
        id,
        name: values.name,
        tagline: values.tagline,
        banner: values.banner,
        gallery: [values.banner],
        category: values.category,
        date: values.date,
        time: values.time,
        venue: values.venue,
        city: values.city,
        price: values.price,
        rating: 0,
        reviews: 0,
        attendees: 0,
        about: values.about,
        tickets: [{ id: "t1", name: "General", price: values.price, perks: [], left: 999 }],
        schedule: [],
        faqs: [],
      });
      toast.success("Event created");
      setOpen(false);
      form.reset();
      refetchEvents();
    } catch {
      toast.error("Couldn't create event — please try again");
    }
  });

  const handleCheckIn = async (bookingId: string) => {
    try {
      await checkInBooking(bookingId);
      toast.success("Guest checked in");
      refetchBookings();
    } catch {
      toast.error("Couldn't check in — please try again");
    }
  };

  return (
    <SiteLayout mesh>
      <Section className="pt-10">
        <SectionHeader eyebrow="Publisher" title="Your events" description="Create and manage your event listings." />

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="hero" className="mb-6">
              <CalendarPlus className="h-4 w-4" /> Create event
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[85vh] max-w-lg overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create a new event</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-3">
              {(
                [
                  ["name", "Event name"],
                  ["tagline", "Tagline"],
                  ["banner", "Banner image URL"],
                  ["category", "Category (e.g. music)"],
                  ["date", "Date (e.g. Sat, 12 Sep 2026)"],
                  ["time", "Time (e.g. 6:00 PM)"],
                  ["venue", "Venue"],
                  ["city", "City"],
                ] as const
              ).map(([id, label]) => (
                <div key={id} className="space-y-1.5">
                  <Label htmlFor={id}>{label}</Label>
                  <Input id={id} {...form.register(id)} aria-invalid={!!form.formState.errors[id]} />
                  {form.formState.errors[id] && (
                    <p className="text-xs font-medium text-destructive">{form.formState.errors[id]?.message}</p>
                  )}
                </div>
              ))}
              <div className="space-y-1.5">
                <Label htmlFor="price">Ticket price (INR)</Label>
                <Input id="price" type="number" min={0} {...form.register("price")} />
                {form.formState.errors.price && (
                  <p className="text-xs font-medium text-destructive">{form.formState.errors.price.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="about">About</Label>
                <Textarea id="about" rows={4} {...form.register("about")} />
                {form.formState.errors.about && (
                  <p className="text-xs font-medium text-destructive">{form.formState.errors.about.message}</p>
                )}
              </div>
              <Button type="submit" variant="hero" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Creating…" : "Create event"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>

        {isLoading ? (
          <div className="shimmer h-40 w-full rounded-3xl" />
        ) : events.length === 0 ? (
          <EmptyState
            icon={<CalendarPlus className="h-6 w-6" />}
            title="No events yet"
            description="Create your first event to start selling tickets."
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-3">
              {events.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setSelectedEventId(e.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                    selectedEventId === e.id ? "border-primary bg-primary/10" : "border-border/60"
                  }`}
                >
                  <p className="font-semibold">{e.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {e.date} · {e.venue}, {e.city}
                  </p>
                </button>
              ))}
            </div>

            <div className="glass-strong rounded-3xl p-6">
              <h3 className="font-bold">Bookings</h3>
              {!selectedEventId ? (
                <p className="mt-3 text-sm text-muted-foreground">Select an event to see its bookings.</p>
              ) : bookings.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">No bookings yet for this event.</p>
              ) : (
                <div className="mt-4 space-y-3">
                  {bookings.map((b) => (
                    <div key={b.id} className="flex items-center justify-between rounded-xl border border-border/60 p-3">
                      <div>
                        <p className="text-sm font-semibold">
                          {b.ticketTypeName} × {b.quantity}
                        </p>
                        <p className="text-xs text-muted-foreground">{inr(b.amount)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={b.checkinStatus === "checked-in" ? "accent" : "outline"}>
                          {b.checkinStatus}
                        </Badge>
                        {b.checkinStatus === "pending" && (
                          <Button size="sm" variant="outline" onClick={() => handleCheckIn(b.id)}>
                            Check in
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Section>
    </SiteLayout>
  );
}
