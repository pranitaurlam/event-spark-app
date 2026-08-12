import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function StatCard({
  label,
  value,
  delta,
  icon,
  delay = 0,
}: {
  label: string;
  value: string;
  delta?: number;
  icon: ReactNode;
  delay?: number;
}) {
  const up = (delta ?? 0) >= 0;
  return (
    <Reveal delay={delay}>
      <div className="card-hover glass rounded-3xl p-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <p className="min-w-0 truncate text-sm text-muted-foreground">{label}</p>
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary">
            {icon}
          </span>
        </div>
        <p className="mt-3 text-2xl font-bold tracking-tight">{value}</p>
        {delta !== undefined && (
          <p
            className={`mt-1 flex items-center gap-1 text-xs font-semibold ${
              up ? "text-accent" : "text-destructive"
            }`}
          >
            {up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {Math.abs(delta)}% vs last month
          </p>
        )}
      </div>
    </Reveal>
  );
}