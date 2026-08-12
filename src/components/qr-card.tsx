import { motion } from "motion/react";
import { Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

function hash(seed: string, i: number) {
  let h = 2166136261;
  const s = `${seed}:${i}`;
  for (let k = 0; k < s.length; k++) {
    h ^= s.charCodeAt(k);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 100;
}

export function QrGraphic({ seed, size = 168 }: { seed: string; size?: number }) {
  const grid = 21;
  const cell = size / grid;
  const isFinder = (x: number, y: number) =>
    (x < 7 && y < 7) || (x > grid - 8 && y < 7) || (x < 7 && y > grid - 8);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`QR code for booking ${seed}`}
      className="rounded-xl bg-white p-2"
    >
      {Array.from({ length: grid }).flatMap((_, y) =>
        Array.from({ length: grid }).map((_, x) => {
          if (isFinder(x, y)) return null;
          if (hash(seed, y * grid + x) > 52) return null;
          return (
            <rect
              key={`${x}-${y}`}
              x={x * cell}
              y={y * cell}
              width={cell * 0.92}
              height={cell * 0.92}
              rx={cell * 0.22}
              fill="#1E293B"
            />
          );
        }),
      )}
      {(
        [
          [0, 0],
          [grid - 7, 0],
          [0, grid - 7],
        ] as [number, number][]
      ).map(([fx, fy]) => (
        <g key={`${fx}-${fy}`}>
          <rect
            x={fx * cell}
            y={fy * cell}
            width={cell * 7}
            height={cell * 7}
            rx={cell * 1.6}
            fill="none"
            stroke="#1E293B"
            strokeWidth={cell}
          />
          <rect
            x={(fx + 2) * cell}
            y={(fy + 2) * cell}
            width={cell * 3}
            height={cell * 3}
            rx={cell * 0.8}
            fill="#6C63FF"
          />
        </g>
      ))}
    </svg>
  );
}

export function QrCard({
  bookingId,
  eventName,
  meta,
  ticket,
}: {
  bookingId: string;
  eventName: string;
  meta: string;
  ticket: string;
}) {
  return (
    <motion.div
      whileHover={{ rotateY: 8, rotateX: -4 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className="glass-strong overflow-hidden rounded-3xl"
    >
      <div className="gradient-primary px-6 py-4 text-primary-foreground">
        <p className="text-xs uppercase tracking-widest opacity-80">Entry pass</p>
        <h3 className="truncate text-lg font-bold">{eventName}</h3>
      </div>
      <div className="grid gap-5 p-6 sm:grid-cols-[auto_minmax(0,1fr)]">
        <QrGraphic seed={bookingId} />
        <div className="min-w-0 space-y-3">
          <div>
            <p className="text-xs text-muted-foreground">Booking ID</p>
            <p className="font-mono font-semibold">{bookingId}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Ticket type</p>
            <p className="font-semibold">{ticket}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">When & where</p>
            <p className="text-sm font-medium">{meta}</p>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button size="sm" variant="hero" onClick={() => toast.success("Ticket PDF downloaded")}>
              <Download className="h-4 w-4" /> Download
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast.success("Share link copied")}>
              <Share2 className="h-4 w-4" /> Share
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}