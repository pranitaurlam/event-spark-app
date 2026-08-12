import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function ReviewCard({
  review,
}: {
  review: { name: string; avatar: string; rating: number; date: string; text: string };
}) {
  return (
    <article className="glass rounded-3xl p-6">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
        <Avatar className="size-11 shrink-0">
          <AvatarImage src={review.avatar} alt="" />
          <AvatarFallback>{review.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate font-semibold">{review.name}</p>
          <p className="text-xs text-muted-foreground">{review.date}</p>
        </div>
      </div>
      <p className="mt-3 flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < review.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"}`}
            aria-hidden="true"
          />
        ))}
      </p>
      <p className="mt-3 text-sm text-muted-foreground">{review.text}</p>
    </article>
  );
}