import { Search, MapPin, CalendarDays } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SearchBar({ compactLayout = false }: { compactLayout?: boolean }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        navigate({ to: "/home", search: { q: query || undefined } });
      }}
      className={`glass-strong flex flex-col gap-2 rounded-3xl p-2 sm:flex-row sm:items-center ${
        compactLayout ? "" : "sm:p-2.5"
      }`}
      role="search"
    >
      <label className="flex min-w-0 flex-1 items-center gap-2 px-3">
        <Search className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span className="sr-only">Search events</span>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search events, artists or venues"
          className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
        />
      </label>
      {!compactLayout && (
        <>
          <span className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />
          <label className="flex items-center gap-2 px-3">
            <MapPin className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="sr-only">City</span>
            <Input
              defaultValue="Mumbai"
              className="w-28 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
            />
          </label>
          <span className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />
          <label className="flex items-center gap-2 px-3">
            <CalendarDays className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="sr-only">Date</span>
            <Input type="date" className="w-36 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0" />
          </label>
        </>
      )}
      <Button type="submit" variant="hero" size="lg" className="shrink-0 rounded-2xl">
        Search
      </Button>
    </form>
  );
}