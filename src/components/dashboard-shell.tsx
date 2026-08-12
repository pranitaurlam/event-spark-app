import { Link, type LinkProps } from "@tanstack/react-router";
import { icons, LogOut, Menu, Ticket } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/theme-toggle";

export type NavItem = { to: LinkProps["to"]; label: string; icon: keyof typeof icons; exact?: boolean };

function NavList({ items }: { items: NavItem[] }) {
  return (
    <nav aria-label="Dashboard" className="flex flex-col gap-1">
      {items.map((item) => {
        const Icon = icons[item.icon];
        return (
          <Link
            key={String(item.to)}
            to={item.to}
            activeOptions={{ exact: item.exact ?? false }}
            className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground" }}
          >
            <Icon className="h-4.5 w-4.5 shrink-0" />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function DashboardShell({
  items,
  role,
  title,
  subtitle,
  actions,
  children,
}: {
  items: NavItem[];
  role: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-dvh w-full bg-background">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar p-4 lg:flex">
        <Link to="/" className="mb-8 flex items-center gap-2 px-2">
          <span className="gradient-primary grid size-10 place-items-center rounded-2xl text-primary-foreground">
            <Ticket className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-extrabold">Glasstix</span>
            <span className="block text-xs text-muted-foreground">{role}</span>
          </span>
        </Link>
        <NavList items={items} />
        <div className="mt-auto pt-6">
          <Button asChild variant="ghost" className="w-full justify-start text-muted-foreground">
            <Link to="/login">
              <LogOut className="h-4 w-4" /> Logout
            </Link>
          </Button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="glass-strong sticky top-0 z-40 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open dashboard menu" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 bg-sidebar">
                <SheetTitle className="text-left">{role}</SheetTitle>
                <div className="mt-6">
                  <NavList items={items} />
                </div>
              </SheetContent>
            </Sheet>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold sm:text-xl">{title}</h1>
              {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {actions}
            <ThemeToggle />
            <Avatar className="size-10">
              <AvatarImage
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
                alt=""
              />
              <AvatarFallback>SD</AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}