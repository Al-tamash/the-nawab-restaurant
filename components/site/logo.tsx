import Link from "next/link";
import { cn } from "@/lib/utils";
import { restaurant } from "@/lib/data/restaurant";

export function Logo({
  className,
  variant = "dark", // "dark" (default) for dark backgrounds (white text), "light" for light backgrounds (black text)
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const logoSrc = variant === "dark" ? "/logo-dark-bg.png" : "/logo-light-bg.png";

  return (
    <Link
      href="/"
      aria-label={`${restaurant.name} — home`}
      className={cn("group inline-flex items-center", className)}
    >
      <img
        src={logoSrc}
        alt={restaurant.name}
        className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-12"
      />
    </Link>
  );
}
