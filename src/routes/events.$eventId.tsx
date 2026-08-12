import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Clock, Heart, MapPin, Star } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site-layout";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEvent } from "@/lib/queries";
import { useAppState } from "@/lib/app-state";
import { inr } from "@/lib/format";

export const Route = createFileRoute("/events/$eventId")({
  component: EventDetailPage,
});

function EventDetailPage() {
  const { eventId } = Route.useParams();
  const { data: event, isLoading } = useEvent(eventId);
  const { isWished, toggleWishlist } = useAppState();

  if (isLoading) {
    return (
      <SiteLayout mesh>
        <Section className="pt-10">
          <div className="shimmer h-80 w-full rounded-3xl" />
        </Section>
      </SiteLayout>
    );
  }

  if (!event) {
    return (
      <SiteLayout mesh>
        <Section className="pt-10 text-center">
          <h1 className="text-2xl font-bold">Event not found</h1>
          <p className="mt-2 text-muted-foreground">This event may have been removed.</p>
          <Button asChild variant="hero" className="mt-6">
            <Link to="/home">Browse events</Link>
          </Button>
        </Section>
      </SiteLayout>
    );
  }

  const wished = isWished(event.id);

  return (
    <SiteLayout mesh>
      <Section className="pt-10">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="relative overflow-hidden rounded-3xl">
              <img src={event.banner} alt={`${event.name} banner`} className="aspect-16/9 w-full object-cover" />
              <button
                type="button"
                onClick={() => {
                  toggleWishlist(event.id);
                  toast.success(wished ? "Removed from wishlist" : "Saved to wishlist");
                }}
                aria-label={wished ? `Remove ${event.name} from wishlist` : `Save ${event.name} to wishlist`}
                aria-pressed={wished}
                className="glass absolute right-4 top-4 grid size-11 place-items-center rounded-full"
              >
                <Heart className={`h-5 w-5 ${wished ? "fill-secondary text-secondary" : "text-foreground"}`} />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {event.trending && <Badge variant="coral">Trending</Badge>}
              <Badge variant="accent">{event.category}</Badge>
              <span className="flex items-center gap-1 text-sm font-semibold">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {event.rating}
                <span className="font-normal text-muted-foreground">({event.reviews} reviews)</span>
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{event.name}</h1>
            <p className="mt-2 text-muted-foreground">{event.tagline}</p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              <li className="glass flex items-center gap-2 rounded-2xl p-4 text-sm">
                <CalendarDays className="h-4 w-4 shrink-0 text-primary" /> {event.date}
              </li>
              <li className="glass flex items-center gap-2 rounded-2xl p-4 text-sm">
                <Clock className="h-4 w-4 shrink-0 text-primary" /> {event.time}
              </li>
              <li className="glass flex items-center gap-2 rounded-2xl p-4 text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                {event.venue}, {event.city}
              </li>
            </ul>

            <div className="mt-10">
              <h2 className="text-xl font-bold">About this event</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{event.about}</p>
            </div>

            {event.schedule.length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-bold">Schedule</h2>
                <ul className="mt-4 space-y-4 border-l border-border/60 pl-5">
                  {event.schedule.map((s, i) => (
                    <li key={i} className="relative">
                      <span className="absolute -left-[27px] top-1 size-2.5 rounded-full bg-primary" />
                      <p className="text-sm font-semibold text-primary">{s.time}</p>
                      <p className="font-semibold">{s.title}</p>
                      <p className="text-sm text-muted-foreground">{s.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {event.faqs.length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-bold">FAQs</h2>
                <div className="mt-4 space-y-4">
                  {event.faqs.map((f, i) => (
                    <div key={i} className="glass rounded-2xl p-4">
                      <p className="font-semibold">{f.q}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="glass-strong h-fit rounded-3xl p-6 lg:sticky lg:top-24">
            <p className="text-xs text-muted-foreground">Starting from</p>
            <p className="text-3xl font-bold text-gradient">{inr(event.price)}</p>
            <div className="mt-5 space-y-3">
              {event.tickets.map((t) => (
                <div key={t.id} className="rounded-2xl border border-border/60 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{t.name}</p>
                    <p className="font-bold">{inr(t.price)}</p>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{t.left} left</p>
                </div>
              ))}
            </div>
            <Button asChild variant="hero" size="xl" className="mt-6 w-full">
              <Link to="/booking/$eventId" params={{ eventId: event.id }}>
                Book tickets
              </Link>
            </Button>
          </aside>
        </div>
      </Section>
    </SiteLayout>
  );
}
