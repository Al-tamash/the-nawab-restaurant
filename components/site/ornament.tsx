import { cn } from "@/lib/utils";

/**
 * Centered ornamental divider: a gold hairline with a diamond centrepiece,
 * and an optional word in the middle (e.g. "Our Menu").
 */
export function Ornament({
  label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4 text-gold",
        className,
      )}
      aria-hidden
    >
      <span className="hairline w-16 sm:w-24" />
      <Diamond />
      {label ? (
        <span className="font-display text-sm uppercase tracking-[0.3em] text-gold/90">
          {label}
        </span>
      ) : null}
      <Diamond flip />
      <span className="hairline w-16 sm:w-24" />
    </div>
  );
}

function Diamond({ flip }: { flip?: boolean }) {
  return (
    <svg
      width="8"
      height="8"
      viewBox="0 0 8 8"
      fill="none"
      className={cn(flip && "-scale-y-100")}
    >
      <path d="M4 0L8 4L4 8L0 4Z" fill="currentColor" />
    </svg>
  );
}
