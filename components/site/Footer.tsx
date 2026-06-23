import { Logo } from "./logo";
import { restaurant, primaryPhone, primaryEmail } from "@/lib/data/restaurant";
import { Instagram, Facebook, Youtube, Phone, MapPin, Clock, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const getSocialIcon = (label: string) => {
    switch (label.toLowerCase()) {
      case "instagram":
        return <Instagram className="size-4" />;
      case "facebook":
        return <Facebook className="size-4" />;
      case "youtube":
        return <Youtube className="size-4" />;
      default:
        return null;
    }
  };

  return (
    <footer className="relative bg-charcoal text-cream/90 overflow-hidden">
      {/* Faint top gold glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(247,166,31,0.5), transparent)",
        }}
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* About Column */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <Logo />
          <p className="font-sans text-sm leading-relaxed text-cream/65 max-w-sm mt-2">
            Experience the royal Nawabi cuisine of Hyderabad. Our recipes have been passed down through generations to deliver the authentic taste of the Nizam&rsquo;s courts.
          </p>
          {/* Socials */}
          <div className="flex items-center gap-3 mt-3">
            {restaurant.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-gold/25 text-gold transition-all duration-300 hover:bg-gold hover:text-charcoal cursor-pointer"
                aria-label={social.label}
              >
                {getSocialIcon(social.label)}
              </a>
            ))}
          </div>
        </div>

        {/* Contact Info Column */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <h3 className="font-display text-lg font-bold tracking-wide text-gold">
            Main Branch
          </h3>
          <div className="flex flex-col gap-4 font-sans text-sm">
            <div className="flex items-start gap-3 text-cream/70">
              <MapPin className="size-5 text-gold shrink-0 mt-0.5" />
              <span>
                Road No. 12, Banjara Hills, Venkateswara Colony,
                <br />
                Opp. Hyderabad City Police Commissionerate,
                <br />
                Hyderabad, Telangana 500034
              </span>
            </div>
            <a
              href={`tel:+91${primaryPhone}`}
              className="flex items-center gap-3 text-cream/70 hover:text-gold transition-colors cursor-pointer"
            >
              <Phone className="size-5 text-gold shrink-0" />
              <span>+91 {primaryPhone}</span>
            </a>
            <a
              href={`mailto:${primaryEmail}`}
              className="flex items-center gap-3 text-cream/70 hover:text-gold transition-colors cursor-pointer"
            >
              <Mail className="size-5 text-gold shrink-0" />
              <span>{primaryEmail}</span>
            </a>
          </div>
        </div>

        {/* Opening Hours Column */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h3 className="font-display text-lg font-bold tracking-wide text-gold">
            Opening Hours
          </h3>
          <div className="flex items-start gap-3 font-sans text-sm text-cream/70">
            <Clock className="size-5 text-gold shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-cream/85">Monday – Sunday</p>
              <p className="mt-1">12:00 PM – 11:00 PM</p>
              <p className="mt-3 text-xs text-cream/50">
                Dine-in, Takeaway &amp; Home Delivery
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold/10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-sans text-xs text-cream/50 text-center sm:text-left">
          <p>© {currentYear} The Nawaab&rsquo;s Restaurant. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase">A Legacy of Authentic Hyderabadi Flavours</p>
        </div>
      </div>
    </footer>
  );
}
