import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import { EventCard, EventCardSkeleton } from "@/components/event-card";
import { useAppState } from "@/lib/app-state";
import { useEvents } from "@/lib/queries";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — Glasstix" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist } = useAppState();
  const { data: events = [], isLoading } = useEvents();
  const wishedEvents = events.filter((e) => wishlist.includes(e.id));

  return (
    <SiteLayout mesh>
      <Section className="pt-10">
        <SectionHeader eyebrow="Saved" title="Your wishlist" description="Events you've saved to book later." />
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <EventCardSkeleton key={i} />
            ))}
          </div>
        ) : wishedEvents.length === 0 ? (
          <EmptyState
            icon={<Heart className="h-6 w-6" />}
            title="Your wishlist is empty"
            description="Tap the heart on any event to save it here."
            action={
              <Button asChild variant="hero">
                <Link to="/home">Browse events</Link>
              </Button>
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishedEvents.map((e, i) => (
              <EventCard key={e.id} event={e} index={i} />
            ))}
          </div>
        )}
      </Section>
    </SiteLayout>
  );
}
