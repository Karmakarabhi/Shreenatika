import logoUrl from "@/assets/shreenatika7-logo.svg?no-inline";
import { cn } from "@/lib/utils";

/**
 * An S under an arch of seven flames, after the ring of fire around the dancing Nataraja.
 * The name takes the current text colour; `onDark` picks the gold that suits the surface.
 */
export function Logo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Shreenatika 7"
      viewBox="0 0 542 92"
      className={cn("block h-10 w-auto", className)}
    >
      <use href={`${logoUrl}#name`} className="fill-current" />
      <use href={`${logoUrl}#gold`} className={onDark ? "fill-zari-light" : "fill-zari"} />
    </svg>
  );
}
