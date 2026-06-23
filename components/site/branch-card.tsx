import { Branch } from "@/lib/data/branches";
import { restaurant } from "@/lib/data/restaurant";
import { cn } from "@/lib/utils";

/**
 * A location card: tag, name, address, phone, and an embedded map.
 * Used on the contact page (and a compact preview on home).
 */
export function BranchCard({
  branch,
  className,
  showMap = true,
}: {
  branch: Branch;
  className?: string;
  showMap?: boolean;
}) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-gold/30 bg-charcoal gold-frame text-cream shadow-lg shadow-charcoal/10",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 px-5 pt-5">
        <div>
          {branch.tag ? (
            <span
              className={cn(
                "eyebrow inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold border",
                branch.tag === "Main Branch"
                  ? "bg-gold text-charcoal border-gold"
                  : "bg-gold/10 text-gold border-gold/20"
              )}
            >
              {branch.tag}
            </span>
          ) : null}
          <h3 className="mt-2 font-display text-2xl font-bold text-gold">
            {branch.name}
          </h3>
        </div>
        <MapPinIcon className="size-6 text-gold shrink-0" />
      </div>

      <div className="flex flex-1 flex-col gap-4 px-5 py-5">
        <address className="not-italic text-sm leading-relaxed text-cream/80">
          {branch.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm">
          <a
            href={branch.phoneHref}
            className="inline-flex items-center gap-2 text-cream/90 transition-colors hover:text-gold cursor-pointer"
          >
            <PhoneIcon className="size-4 text-gold" />
            {branch.phone}
          </a>
          <span className="inline-flex items-center gap-2 text-cream/70">
            <ClockIcon className="size-4 text-gold" />
            {restaurant.hours.summary}
          </span>
        </div>

        <a
          href={branch.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-2 cursor-pointer"
        >
          Get directions
          <ArrowIcon className="size-3.5" />
        </a>
      </div>

      {showMap ? (
        <div className="aspect-[16/10] w-full border-t border-gold/15 bg-black/30">
          <iframe
            title={`Map of The Nawaab's, ${branch.name}`}
            src={branch.mapEmbedSrc}
            className="size-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      ) : null}
    </article>
  );
}

/* Inline icons kept local to avoid an extra icon import surface. */
function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 21s7-5.686 7-11a7 7 0 10-14 0c0 5.314 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M6.5 4h3l1.5 4-2 1.5a12 12 0 005.5 5.5l1.5-2 4 1.5v3a2 2 0 01-2.2 2A16.5 16.5 0 014.5 6.2 2 2 0 016.5 4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function ClockIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7.5V12l3 1.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
