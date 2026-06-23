import { formatPrice, type Item } from "@/lib/data/menu";
import { cn } from "@/lib/utils";

/**
 * A single menu line: veg/non-veg dot, name, dotted leader, and price.
 * Styled for light backgrounds (Cream).
 */
export function MenuItemCard({ item }: { item: Item }) {
  return (
    <li className="group flex items-start gap-4 py-4 border-b border-gold/12 last:border-0 transition-colors hover:bg-gold/[0.02] -mx-2 px-2 rounded-lg">
      <VegMark veg={item.veg} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <h3 className="font-display text-base sm:text-lg font-bold text-charcoal group-hover:text-gold transition-colors duration-300">
            {item.name}
          </h3>
          {/* dotted leader fills the space between name and price */}
          <span
            className="mb-1 hidden flex-1 border-b border-dotted border-gold/25 sm:block"
            aria-hidden
          />
          <span className="font-sans text-sm sm:text-base font-bold text-gold shrink-0">
            {formatPrice(item.price)}
          </span>
        </div>
        {item.description ? (
          <p className="mt-1 text-xs sm:text-sm leading-relaxed text-charcoal/65 pr-2">
            {item.description}
          </p>
        ) : null}
      </div>
      {item.image && (
        <div className="relative size-16 sm:size-20 shrink-0 overflow-hidden rounded-xl border border-gold/15 bg-black/5 shadow-sm group-hover:border-gold/50 group-hover:shadow-md transition-all duration-300">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </div>
      )}
    </li>
  );
}

/**
 * Standard Indian veg / non-veg indicator square.
 * Green = vegetarian, red = non-vegetarian.
 */
export function VegMark({ veg }: { veg?: boolean }) {
  const isVeg = !!veg;
  return (
    <span
      className={cn(
        "mt-1.5 size-3.5 shrink-0 rounded-[3px] border flex items-center justify-center",
        isVeg ? "border-green-600 bg-green-50/50" : "border-red-600 bg-red-50/50",
      )}
      title={isVeg ? "Vegetarian" : "Non-vegetarian"}
      aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
    >
      <span
        className={cn(
          "block size-1.5 rounded-full",
          isVeg ? "bg-green-600" : "bg-red-600",
        )}
      />
    </span>
  );
}
