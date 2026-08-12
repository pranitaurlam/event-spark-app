import { Link } from "@tanstack/react-router";
import { icons } from "lucide-react";
import type { Category } from "@/data/events";

export function CategoryChip({
  category,
  active,
  onSelect,
}: {
  category: Category;
  active?: boolean;
  onSelect?: () => void;
}) {
  const Icon = icons[category.icon as keyof typeof icons] ?? icons.Sparkles;
  const className = `card-hover glass group flex flex-col items-center gap-3 rounded-3xl p-5 text-center ${
    active ? "ring-2 ring-primary" : ""
  }`;
  const body = (
    <>
      <span className="gradient-primary grid size-12 place-items-center rounded-2xl text-primary-foreground transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-6 w-6" />
      </span>
      <span className="text-sm font-semibold">{category.name}</span>
      <span className="text-xs text-muted-foreground">{category.count} events</span>
    </>
  );

  if (onSelect) {
    return (
      <button type="button" onClick={onSelect} aria-pressed={active} className={className}>
        {body}
      </button>
    );
  }

  return (
    <Link to="/home" className={className}>
      {body}
    </Link>
  );
}