"use client";

import React, { useState } from "react";
import { branches } from "@/lib/data/branches";
import { restaurant, primaryPhone, primaryEmail } from "@/lib/data/restaurant";
import { Section } from "@/components/site/section";
import { PageHeader } from "@/components/site/PageHeader";
import { BranchCard } from "@/components/site/branch-card";
import { Reveal } from "@/components/site/motion";
import { Phone, Mail, Instagram, Facebook, Youtube, Clock, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", phone: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1200);
  };

  return (
    <div className="flex flex-col w-full bg-paper min-h-screen">
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact &amp; Locations"
        intro="Visit your nearest Nawaab's outlet or drop us a message — we'd love to host you."
        image="/restaurant-img/s10.png"
      />

      {/* 1. Branch Locations Grid */}
      <Section className="bg-paper scroll-mt-20">
        <Reveal className="flex flex-col items-center text-center mb-12 gap-3">
          <span className="eyebrow">Our Outlets</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
            Branches in Hyderabad
          </h2>
          <span className="hairline w-24" />
          <p className="max-w-xl text-sm sm:text-base text-charcoal/70 leading-relaxed">
            Visit your nearest Nawaab&rsquo;s outlet to experience our legendary dine-in hospitality, or order fresh takeaway.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {branches.map((branch, idx) => (
            <Reveal key={branch.id} delay={(idx % 2) * 0.1}>
              <BranchCard branch={branch} showMap={true} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 2. Contact Details & Forms (Split Layout) */}
      <section className="dark-section bg-charcoal text-cream py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Socials Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <span className="eyebrow">Quick Connect</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-cream mt-2">
                Get in Touch
              </h2>
              <span className="hairline mt-3 block w-12" />
            </div>

            <p className="font-sans text-sm sm:text-base text-cream/75 leading-relaxed">
              Have questions about catering, private events, or table reservations at our flagship outlet? Drop us a message or contact us directly.
            </p>

            <div className="flex flex-col gap-5 font-sans text-sm sm:text-base">
              <a
                href={`tel:+91${primaryPhone}`}
                className="group flex items-center gap-4 text-cream/85 hover:text-gold transition-colors"
              >
                <span className="flex size-12 items-center justify-center rounded-full border border-gold/25 bg-gold/5 text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-charcoal">
                  <Phone className="size-5" />
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Phone Number</h4>
                  <p className="text-base font-semibold text-cream/85 mt-0.5">+91 {primaryPhone}</p>
                </div>
              </a>

              <a
                href={`mailto:${primaryEmail}`}
                className="group flex items-center gap-4 text-cream/85 hover:text-gold transition-colors"
              >
                <span className="flex size-12 items-center justify-center rounded-full border border-gold/25 bg-gold/5 text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-charcoal">
                  <Mail className="size-5" />
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Email Address</h4>
                  <p className="text-base font-semibold text-cream/85 mt-0.5">{primaryEmail}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-cream/85">
                <span className="flex size-12 items-center justify-center rounded-full border border-gold/25 bg-gold/5 text-gold">
                  <Clock className="size-5" />
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Opening Hours</h4>
                  <p className="text-base text-cream/85 mt-0.5">{restaurant.hours.summary}</p>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-2">
              <h4 className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-cream/50 mb-4">
                Follow the flavour
              </h4>
              <div className="flex items-center gap-3">
                {restaurant.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-11 items-center justify-center rounded-full border border-gold/25 text-gold transition-all duration-300 hover:bg-gold hover:text-charcoal cursor-pointer"
                    aria-label={social.label}
                  >
                    {getSocialIcon(social.label)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 rounded-2xl border border-gold/25 bg-white/[0.03] p-6 sm:p-10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] relative overflow-hidden">
            <span className="corner-ornament tl" aria-hidden />
            <span className="corner-ornament br" aria-hidden />
            <div className="mb-6">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-cream">Send Us a Message</h3>
              <p className="font-sans text-xs sm:text-sm text-cream/60 mt-1">
                We will revert back to you within 24 hours.
              </p>
            </div>

            {isSuccess && (
              <div className="mb-6 rounded-xl bg-green-500/10 border border-green-500/30 p-4 text-green-300 flex items-start gap-3 animate-fade-in">
                <CheckCircle2 className="size-5 text-green-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">Message Sent Successfully!</p>
                  <p className="text-xs text-green-300/80 mt-0.5">
                    Thank you for reaching out to The Nawaab&rsquo;s. We will contact you shortly.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-sans text-xs font-bold uppercase tracking-[0.15em] text-cream/70">
                  Full Name <span className="text-gold">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Mohd Azimullah"
                  className="w-full bg-white/[0.04] border border-gold/20 rounded-lg px-4 py-3 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="font-sans text-xs font-bold uppercase tracking-[0.15em] text-cream/70">
                  Phone Number <span className="text-gold">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. 9866066673"
                  className="w-full bg-white/[0.04] border border-gold/20 rounded-lg px-4 py-3 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-sans text-xs font-bold uppercase tracking-[0.15em] text-cream/70">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about table bookings, private caterings, or feedback..."
                  className="w-full bg-white/[0.04] border border-gold/20 rounded-lg px-4 py-3 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 resize-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gold text-charcoal font-bold px-7 py-3.5 text-xs sm:text-sm uppercase tracking-[0.2em] hover:bg-gold/90 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_18px_35px_-12px_rgba(247,166,31,0.6)]"
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="size-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
