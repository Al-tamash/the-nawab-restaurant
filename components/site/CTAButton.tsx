import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface CTAButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "light";
  href?: string;
  children: React.ReactNode;
}

export function CTAButton({
  variant = "primary",
  href,
  className,
  children,
  ...props
}: CTAButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-sans text-xs sm:text-sm font-bold tracking-[0.2em] uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 cursor-pointer";

  const variants = {
    primary:
      "bg-gold text-charcoal border border-gold hover:bg-gold/90 hover:shadow-[0_18px_35px_-12px_rgba(247,166,31,0.6)] hover:-translate-y-0.5 active:translate-y-0",
    secondary:
      "bg-transparent text-gold border border-gold hover:bg-gold hover:text-charcoal hover:-translate-y-0.5 active:translate-y-0",
    light:
      "bg-white text-charcoal border border-white hover:bg-cream hover:-translate-y-0.5 active:translate-y-0",
  };

  const combinedClassName = cn(baseStyles, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
