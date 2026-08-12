import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart, LogOut, Menu, Ticket, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuth } from "@/lib/auth";

const links = [
  { to: "/home", label: "Explore" },
  { to: "/tickets", label: "My Tickets" },
  { to: "/wishlist", label: "Wishlist" },
  { to: "/publisher", label: "Publisher" },
  { to: "/admin", label: "Admin" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate({ to: "/" });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-strong" : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-6">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <span className="gradient-primary grid size-10 shrink-0 place-items-center rounded-2xl text-primary-foreground">
              <Ticket className="h-5 w-5" />
            </span>
            <span className="truncate text-lg font-extrabold tracking-tight">Glasstix</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/10 hover:text-foreground"
                activeProps={{ className: "text-foreground bg-accent/15" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Button asChild variant="ghost" size="icon" aria-label="Wishlist" className="hidden sm:inline-flex">
            <Link to="/wishlist">
              <Heart className="h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon" aria-label="Profile" className="hidden sm:inline-flex">
            <Link to="/profile">
              <User className="h-5 w-5" />
            </Link>
          </Button>
          {user ? (
            <Button
              variant="outline"
              size="sm"
              className="hidden md:inline-flex"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" /> Logout
            </Button>
          ) : (
            <>
              <Button asChild variant="outline" size="sm" className="hidden md:inline-flex">
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild variant="hero" size="sm" className="hidden md:inline-flex">
                <Link to="/register">Register</Link>
              </Button>
            </>
          )}

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="text-left">Menu</SheetTitle>
              <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
                {[...links, { to: "/profile", label: "Profile" } as const].map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="rounded-xl px-3 py-3 text-base font-medium hover:bg-accent/10"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-2">
                {user ? (
                  <Button variant="outline" onClick={handleLogout}>
                    <LogOut className="h-4 w-4" /> Logout
                  </Button>
                ) : (
                  <>
                    <Button asChild variant="outline">
                      <Link to="/login">Login</Link>
                    </Button>
                    <Button asChild variant="hero">
                      <Link to="/register">Register</Link>
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}