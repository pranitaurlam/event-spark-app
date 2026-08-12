import { BadgeCheck } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { Organizer } from "@/data/events";

export function OrganizerCard({ organizer }: { organizer: Organizer }) {
  return (
    <article className="card-hover glass flex h-full flex-col items-start gap-4 rounded-3xl p-6">
      <div className="grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
        <Avatar className="size-14 shrink-0">
          <AvatarImage src={organizer.avatar} alt="" />
          <AvatarFallback>{organizer.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <h3 className="flex min-w-0 items-center gap-1.5 font-bold">
            <span className="truncate">{organizer.name}</span>
            {organizer.verified && (
              <BadgeCheck className="h-4 w-4 shrink-0 text-accent" aria-label="Verified organiser" />
            )}
          </h3>
          <p className="text-xs text-muted-foreground">
            {organizer.events} events · {organizer.followers} followers
          </p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{organizer.bio}</p>
      <Button variant="outline" size="sm" className="mt-auto">
        Follow organiser
      </Button>
    </article>
  );
}