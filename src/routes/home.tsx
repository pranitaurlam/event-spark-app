import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { Section, SectionHeader } from "@/components/section";
import { SearchBar } from "@/components/search-bar";
import { EventCard } from "@/components/event-card";
import { CategoryChip } from "@/components/category-chip";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { SearchX } from "lucide-react";
import { useCategories, useEvents } from "@/lib/queries";

export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "Browse Events — Glasstix" },
      { name: "description", content: "Filter concerts, tech summits, comedy and food events by category and city." },
      { property: "og:title", content: "Browse Events — Glasstix" },
      { property: "og:description", content: "Filter every live event by category and city." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [active, setActive] = useState<string | null>(null);
  const { data: categories = [] } = useCategories();
  const { data: events = [] } = useEvents();
  const list = useMemo(() => (active ? events.filter((e) => e.category === active) : events), [active, events]);
  const recentlyViewed = useMemo(() => [events[2], events[5], events[8]], [events]);

  return (
    <SiteLayout mesh>
      <Section className="pt-10">
        <SectionHeader eyebrow="Discover" title="Find your next event" description="Search, filter and book in seconds." />
        <SearchBar />
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button variant={active ? "outline" : "hero"} size="sm" onClick={() => setActive(null)}>
            All events
          </Button>
          {categories.map((c) => (
            <CategoryChip
              key={c.id}
              category={c}
              active={active === c.id}
              onSelect={() => setActive(active === c.id ? null : c.id)}
            />
          ))}
        </div>
      </Section>

      <Section className="pt-4">
        {list.length === 0 ? (
          <EmptyState
            icon={<SearchX className="h-6 w-6" />}
            title="No events in this category yet"
            description="Try another category — new events are added every day."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((e, i) => (
              <EventCard key={e.id} event={e} index={i} />
            ))}
          </div>
        )}
      </Section>

      <Section>
        <SectionHeader eyebrow="Pick up where you left off" title="Recently viewed" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recentlyViewed.filter(Boolean).map((e, i) => (
            <EventCard key={e!.id} event={e!} index={i} />
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}