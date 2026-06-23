"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { Menu, X, Phone } from "lucide-react";
import { primaryPhone } from "@/lib/data/restaurant";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Home page has a full-bleed hero → navbar starts transparent then solidifies on scroll.
  // Inner pages have dark banner headers → navbar is solid from the top.
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500",
        transparent
          ? "bg-transparent"
          : "bg-charcoal/95 backdrop-blur-md border-b border-gold/15 shadow-lg shadow-charcoal/20"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 h-20 lg:h-24">
        <Logo />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-sans text-xs lg:text-sm font-bold uppercase tracking-[0.2em] transition-colors duration-300 relative py-2 group",
                  isActive ? "text-gold" : "text-cream/90 hover:text-gold"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300",
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Reserve CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:+91${primaryPhone}`}
            className="hidden lg:inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-gold transition-all duration-300 hover:bg-gold hover:text-charcoal hover:border-gold"
          >
            <Phone className="size-3.5" />
            Reserve
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={toggleMenu}
            className="rounded-lg p-2 text-cream hover:bg-white/5 md:hidden focus:outline-none focus:ring-2 focus:ring-gold/50 cursor-pointer"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="size-6 text-gold" /> : <Menu className="size-6 text-gold" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      <div
        className={cn(
          "overflow-hidden border-t border-gold/15 bg-charcoal text-cream md:hidden transition-all duration-500",
          isOpen ? "max-h-96" : "max-h-0 border-t-0"
        )}
      >
        <nav className="flex flex-col px-5 py-4 gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "font-sans text-sm font-bold uppercase tracking-[0.2em] py-3 px-4 rounded-md transition-colors",
                  isActive
                    ? "bg-gold/10 text-gold border-l-2 border-gold"
                    : "text-cream/80 hover:bg-white/5 hover:text-gold"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={`tel:+91${primaryPhone}`}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-charcoal"
          >
            <Phone className="size-4" />
            Reserve a Table
          </a>
        </nav>
      </div>
    </header>
  );
}
