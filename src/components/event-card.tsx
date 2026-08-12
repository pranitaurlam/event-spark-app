import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { CalendarDays, Clock, Heart, MapPin, Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppState } from "@/lib/app-state";
import { inr } from "@/lib/format";
import type { Event } from "@/data/events";

export function EventCard({ event, index = 0 }: { event: Event; index?: number }) {
  const { isWished, toggleWishlist } = useAppState();
  const wished = isWished(event.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index, 6) * 0.06 }}
      className="card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card"
    >
      <div className="relative aspect-16/10 overflow-hidden">
        <img
          src={event.banner}
          alt={`${event.name} banner`}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {event.trending && <Badge variant="coral">Trending</Badge>}
          {event.price === 0 && <Badge variant="accent">Free entry</Badge>}
        </div>
        <button
          type="button"
          onClick={() => {
            toggleWishlist(event.id);
            toast.success(wished ? "Removed from wishlist" : "Saved to wishlist");
          }}
          aria-label={wished ? `Remove ${event.name} from wishlist` : `Save ${event.name} to wishlist`}
          aria-pressed={wished}
          className="glass absolute right-3 top-3 grid size-11 place-items-center rounded-full transition-transform hover:scale-110"
        >
          <Heart className={`h-5 w-5 ${wished ? "fill-secondary text-secondary" : "text-foreground"}`} />
        </button>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          <Star className="h-3.5 w-3.5 fill-current text-amber-300" aria-hidden="true" />
          {event.rating}
          <span className="font-normal opacity-80">({event.reviews})</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="line-clamp-2 text-lg font-bold leading-snug">
          <Link to="/events/$eventId" params={{ eventId: event.id }} className="hover:text-primary">
            {event.name}
          </Link>
        </h3>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{event.date}</span>
          </li>
          <li className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{event.time}</span>
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {event.venue}, {event.city}
            </span>
          </li>
        </ul>
        <div className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 pt-2">
          <p className="min-w-0">
            <span className="text-xs text-muted-foreground">From </span>
            <span className="text-lg font-bold text-gradient">{inr(event.price)}</span>
          </p>
          <Button asChild variant="hero" size="sm" className="shrink-0 rounded-xl px-4">
            <Link to="/booking/$eventId" params={{ eventId: event.id }}>
              Book Now
            </Link>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

export function EventCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border/60 bg-card">
      <div className="shimmer aspect-16/10 w-full" />
      <div className="space-y-3 p-5">
        <div className="shimmer h-5 w-4/5 rounded-md" />
        <div className="shimmer h-4 w-2/3 rounded-md" />
        <div className="shimmer h-4 w-1/2 rounded-md" />
        <div className="shimmer h-10 w-full rounded-xl" />
      </div>
    </div>
  );
}