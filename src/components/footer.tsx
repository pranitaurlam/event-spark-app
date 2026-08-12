import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Ticket, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const columns = [
  {
    title: "Discover",
    links: [
      { label: "Explore events", to: "/home" as const },
      { label: "Trending", to: "/home" as const },
      { label: "Wishlist", to: "/wishlist" as const },
      { label: "My tickets", to: "/tickets" as const },
    ],
  },
  {
    title: "Organisers",
    links: [
      { label: "Publisher dashboard", to: "/publisher" as const },
      { label: "Publish an event", to: "/publisher" as const },
      { label: "Manage events", to: "/publisher" as const },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Login", to: "/login" as const },
      { label: "Register", to: "/register" as const },
      { label: "Profile", to: "/profile" as const },
      { label: "Admin console", to: "/admin" as const },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="glass-strong mb-14 grid gap-6 rounded-3xl p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold">Never miss a night out</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Weekly picks for your city, plus early access to tier-one tickets.
            </p>
          </div>
          <form
            className="flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("You're subscribed. Watch your inbox on Fridays.");
            }}
          >
            <label className="min-w-0 flex-1">
              <span className="sr-only">Email address</span>
              <Input type="email" required placeholder="you@email.com" className="h-12 rounded-2xl sm:w-72" />
            </label>
            <Button type="submit" variant="hero" size="lg">
              Subscribe
            </Button>
          </form>
        </div>

        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="gradient-primary grid size-10 place-items-center rounded-2xl text-primary-foreground">
                <Ticket className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold">Glasstix</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Premium event discovery, instant QR ticketing and organiser tooling — in one place.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { Icon: Twitter, label: "Twitter" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Linkedin, label: "LinkedIn" },
              ].map(({ Icon, label }) => (
                <Button key={label} variant="glass" size="icon" aria-label={label}>
                  <Icon className="h-4 w-4" />
                </Button>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-bold uppercase tracking-wide text-muted-foreground">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-foreground/80 hover:text-primary">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-12 border-t border-border/60 pt-6 text-xs text-muted-foreground">
          © 2026 Glasstix. Demo interface with sample data — no real transactions are processed.
        </p>
      </div>
    </footer>
  );
}