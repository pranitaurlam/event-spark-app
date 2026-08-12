import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { motion } from "motion/react";
import { ArrowRight, PlayCircle, ShieldCheck, Sparkles, Star, Users } from "lucide-react";
import heroImage from "@/assets/hero-events.jpg";
import { SiteLayout } from "@/components/site-layout";
import { Section, SectionHeader } from "@/components/section";
import { SearchBar } from "@/components/search-bar";
import { EventCard } from "@/components/event-card";
import { CategoryChip } from "@/components/category-chip";
import { OrganizerCard } from "@/components/organizer-card";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { testimonials } from "@/data/events";
import { useCategories, useEvents, useOrganizers } from "@/lib/queries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Glasstix — Book Concerts, Conferences & Comedy Nights" },
      {
        name: "description",
        content:
          "Discover trending events near you, pick your tickets and enter with a QR pass. Premium event ticketing for fans and organisers.",
      },
      { property: "og:title", content: "Glasstix — Premium Event Ticketing" },
      {
        property: "og:description",
        content: "Trending concerts, conferences and comedy nights with instant QR ticketing.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  const { data: categories = [] } = useCategories();
  const { data: organizers = [] } = useOrganizers();
  const { data: events = [] } = useEvents();
  const trendingEvents = useMemo(() => events.filter((e) => e.trending), [events]);
  const upcomingEvents = useMemo(() => events.slice(3, 9), [events]);
  const nearbyEvents = useMemo(
    () => [...events].sort((a, b) => (a.distanceKm ?? 99) - (b.distanceKm ?? 99)).slice(0, 4),
    [events],
  );

  return (
    <SiteLayout mesh>
      <section className="relative overflow-hidden px-4 pb-10 pt-6 sm:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              Over 1,400 live events this month
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06, duration: 0.6 }}
              className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl"
            >
              Every great night out <span className="text-gradient">starts with a ticket</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.6 }}
              className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg"
            >
              Discover concerts, conferences, comedy and food experiences around you. Book in three taps and
              walk in with a QR pass on your phone.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button asChild variant="hero" size="xl">
                <Link to="/home">
                  Explore Events <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="glass" size="xl">
                <Link to="/register">
                  <PlayCircle className="h-5 w-5" /> Become Publisher
                </Link>
              </Button>
            </motion.div>

            <div className="mt-10 max-w-3xl">
              <SearchBar />
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              {[
                { label: "Events hosted", value: "12.4K", Icon: Sparkles },
                { label: "Happy guests", value: "1.8M", Icon: Users },
                { label: "Secure payouts", value: "100%", Icon: ShieldCheck },
              ].map(({ label, value, Icon }) => (
                <div key={label} className="glass rounded-2xl p-4">
                  <Icon className="mb-2 h-4 w-4 text-primary" aria-hidden="true" />
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="text-xl font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="animate-float overflow-hidden rounded-[2rem] shadow-lift"
            >
              <img
                src={heroImage}
                alt="Crowd with raised hands at a music festival lit by purple stage lights"
                width={1600}
                height={1104}
                className="aspect-4/5 w-full object-cover sm:aspect-4/3 lg:aspect-4/5"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-strong absolute -bottom-6 left-4 right-4 rounded-3xl p-4 sm:left-8 sm:right-auto sm:w-72"
            >
              <p className="text-xs text-muted-foreground">Selling fast</p>
              <p className="truncate font-bold">Neon Skyline Festival</p>
              <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                4.9 · 18,400 going
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Section className="pt-20">
        <SectionHeader
          eyebrow="Browse"
          title="Popular categories"
          description="Jump straight to the kind of night you're in the mood for."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((c) => (
            <CategoryChip key={c.id} category={c} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Hot right now"
          title="Trending events"
          description="The shows people in your city are booking this week."
          action={{ label: "View all", to: "/home" }}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trendingEvents.map((e, i) => (
            <EventCard key={e.id} event={e} index={i} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Plan ahead" title="Upcoming events" action={{ label: "View all", to: "/home" }} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcomingEvents.slice(0, 6).map((e, i) => (
            <EventCard key={e.id} event={e} index={i} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Close by" title="Nearby events" description="Within 20 km of Mumbai." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {nearbyEvents.map((e, i) => (
            <EventCard key={e.id} event={e} index={i} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Trusted curators" title="Featured organizers" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {organizers.map((o) => (
            <OrganizerCard key={o.id} organizer={o} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Loved by fans" title="What people say" />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08}>
              <figure className="glass card-hover flex h-full flex-col gap-5 rounded-3xl p-7">
                <blockquote className="text-lg font-medium leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-auto grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                  <Avatar className="size-11 shrink-0">
                    <AvatarImage src={t.avatar} alt="" />
                    <AvatarFallback>{t.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>
    </SiteLayout>
  );
}
