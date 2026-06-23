"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { signatureDishes } from "@/lib/data/signature";
import { restaurant, primaryPhone } from "@/lib/data/restaurant";
import { Section } from "@/components/site/section";
import { Ornament } from "@/components/site/ornament";
import { CTAButton } from "@/components/site/CTAButton";
import { Reveal, fadeInUp, staggerContainer } from "@/components/site/motion";
import {
  Award,
  Flame,
  Leaf,
  Utensils,
  MapPin,
  Phone,
  Clock,
  ChevronRight,
  Star,
  Quote,
} from "lucide-react";

export default function Home() {
  const whyChooseUs = [
    {
      icon: <Award className="size-7 text-gold" />,
      title: "Royal Hyderabadi Recipes",
      desc: "Authentic culinary heritage sourced straight from the royal kitchens of the Nizam.",
    },
    {
      icon: <Flame className="size-7 text-gold" />,
      title: "Dum Cooked to Perfection",
      desc: "Slow-cooked in sealed handis under gentle coals to trap all the aromatic steam.",
    },
    {
      icon: <Leaf className="size-7 text-gold" />,
      title: "Fresh Ingredients Daily",
      desc: "Handpicked produce, clean cuts of meat, and freshly ground whole spices every day.",
    },
    {
      icon: <Utensils className="size-7 text-gold" />,
      title: "Expert Nawabi Chefs",
      desc: "Master chefs specialising in the complex, slow-cooked art of Mughlai gastronomy.",
    },
  ];

  const stats = [
    { value: "15+", label: "Years of Heritage" },
    { value: "120+", label: "Royal Recipes" },
    { value: "5", label: "Outlets in Hyderabad" },
    { value: "4.6★", label: "Diner Rating" },
  ];

  const testimonials = [
    {
      name: "Adnan Qureshi",
      role: "Hyderabad Food Blogger",
      quote:
        "The Mutton Dum Biryani here is the closest to what my grandmother used to make. The spice blend is incredibly authentic without being oily. An absolute masterpiece!",
    },
    {
      name: "Dr. Shalini Mehta",
      role: "Regular Diner",
      quote:
        "The Sheekh Kebabs are unbelievably tender and smoky. The gold accents and royal treatment make every dinner feel like a feast at a palace.",
    },
    {
      name: "Syed Hameed",
      role: "Local Food Critic",
      quote:
        "A must-visit in Hyderabad! Their Murgh Nawabi is cooked to perfection and the Shahi Tukda is the best in the city. Service is prompt and highly hospitable.",
    },
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* ============================================================ */}
      {/* 1. HERO — immersive full-screen cinematic                    */}
      {/* ============================================================ */}
      <section className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-charcoal">
        {/* Background image with slow ken-burns zoom */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/restaurant-img/outer-img.jpeg"
            alt="The Nawaab's Restaurant facade"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center animate-ken-burns"
          />
          {/* Cinematic gradient overlays for legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/55 to-charcoal/95" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/40" />
        </div>

        {/* Decorative corner ornaments */}
        <span className="corner-ornament tl hidden sm:block" aria-hidden />
        <span className="corner-ornament tr hidden sm:block" aria-hidden />
        <span className="corner-ornament bl hidden sm:block" aria-hidden />
        <span className="corner-ornament br hidden sm:block" aria-hidden />

        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center gap-5"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-3">
              <span className="hairline w-10 sm:w-16" />
              <span className="font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.4em] text-gold">
                Welcome to
              </span>
              <span className="hairline w-10 sm:w-16" />
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[1.05] text-white"
            >
              The <span className="text-gold-gradient">Nawaab&apos;s</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="font-display text-lg sm:text-2xl italic text-gold/95 max-w-2xl"
            >
              &ldquo;{restaurant.tagline}&rdquo;
            </motion.p>

            <motion.div variants={fadeInUp}>
              <Ornament className="my-3" />
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="font-sans text-sm sm:text-base text-cream/85 max-w-xl leading-relaxed"
            >
              {restaurant.subtitle}
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 w-full sm:w-auto"
            >
              <CTAButton variant="primary" href="/menu" className="w-full sm:w-auto">
                Explore the Menu
              </CTAButton>
              <CTAButton
                variant="secondary"
                href="/contact"
                className="w-full sm:w-auto"
              >
                Reserve a Table
              </CTAButton>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
          aria-hidden
        >
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-gold/50 p-1.5">
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="size-1.5 rounded-full bg-gold"
            />
          </div>
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/* 2. STATS STRIP — quick credibility                            */}
      {/* ============================================================ */}
      <section className="relative z-20 -mt-px bg-charcoal text-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-gold/15 border-t border-gold/15">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.08}
                className="flex flex-col items-center gap-1 py-8 text-center"
              >
                <span className="font-display text-3xl sm:text-4xl font-bold text-gold">
                  {s.value}
                </span>
                <span className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.2em] text-cream/60">
                  {s.label}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. ABOUT STRIP — elegant pull-quote on cream                  */}
      {/* ============================================================ */}
      <section className="bg-paper py-16 sm:py-20 text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 flex flex-col items-center gap-5">
          <span className="eyebrow">Since 2010</span>
          <p className="font-display text-xl sm:text-2xl lg:text-3xl italic leading-relaxed text-charcoal">
            &ldquo;Experience the royal Nawabi cuisine of Hyderabad — from slow-cooked Dum Biryani to smoky Sheekh Kebabs, every dish tells a story of heritage.&rdquo;
          </p>
          <Ornament className="mt-1" />
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. SIGNATURE DISHES — editorial cards with featured layout    */}
      {/* ============================================================ */}
      <Section id="signature" className="bg-paper">
        <Reveal className="flex flex-col items-center text-center mb-12 gap-3">
          <span className="eyebrow">Chef&apos;s Selection</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
            Signature Creations
          </h2>
          <span className="hairline w-24" />
          <p className="max-w-xl text-sm sm:text-base text-charcoal/70 leading-relaxed">
            Savour our most celebrated preparations, hand-crafted using traditional
            techniques and the finest ingredients.
          </p>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {signatureDishes.slice(0, 6).map((dish) => (
            <motion.article
              key={dish.id}
              variants={fadeInUp}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-warm-white shadow-[0_18px_40px_-25px_rgba(17,17,17,0.35)] ring-1 ring-gold/15 transition-all duration-500 hover:shadow-[0_30px_60px_-25px_rgba(17,17,17,0.4)] hover:-translate-y-1"
            >
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src={dish.image}
                  alt={dish.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-charcoal/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
                  {dish.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-6 text-center">
                <h3 className="font-display text-xl font-bold text-charcoal">
                  {dish.name}
                </h3>
                <span className="mx-auto h-px w-10 bg-gold/40" />
                <p className="text-sm leading-relaxed text-charcoal/70">
                  {dish.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <Reveal className="mt-12 flex justify-center" delay={0.1}>
          <CTAButton variant="secondary" href="/menu" className="group">
            View Full Menu
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
          </CTAButton>
        </Reveal>
      </Section>

      {/* ============================================================ */}
      {/* 5. WHY CHOOSE US — dark, dramatic section                     */}
      {/* ============================================================ */}
      <section className="relative dark-section bg-charcoal text-cream py-20 sm:py-28 overflow-hidden">
        {/* faint radial gold glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(247,166,31,0.12), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="flex flex-col items-center text-center mb-14 gap-3">
            <span className="eyebrow">Our Gastronomy</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream">
              Dum Cooked to Perfection
            </h2>
            <span className="hairline w-24" />
            <p className="max-w-xl text-sm sm:text-base text-cream/70 leading-relaxed">
              What makes the Nawaab&apos;s dining experience celebrated across Hyderabad.
            </p>
          </Reveal>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {whyChooseUs.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="group relative flex flex-col items-center text-center rounded-2xl border border-gold/15 bg-white/[0.03] p-7 backdrop-blur-sm transition-all duration-500 hover:border-gold/40 hover:bg-white/[0.06]"
              >
                <div className="mb-5 flex size-16 items-center justify-center rounded-full border border-gold/25 bg-gold/5 transition-all duration-500 group-hover:bg-gold group-hover:text-charcoal">
                  {item.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-gold mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-cream/70">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. TESTIMONIALS — quote cards                                 */}
      {/* ============================================================ */}
      <Section className="bg-paper">
        <Reveal className="flex flex-col items-center text-center mb-14 gap-3">
          <span className="eyebrow">Royal Reviews</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
            What Our Diners Say
          </h2>
          <span className="hairline w-24" />
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-7"
        >
          {testimonials.map((t, idx) => (
            <motion.figure
              key={idx}
              variants={fadeInUp}
              className="relative flex flex-col gap-6 rounded-2xl border border-gold/15 bg-warm-white p-8 shadow-[0_18px_40px_-25px_rgba(17,17,17,0.3)]"
            >
              <Quote className="size-9 text-gold/25" aria-hidden />
              <blockquote className="flex-1 font-sans text-sm italic leading-relaxed text-charcoal/80">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-gold" />
                ))}
              </div>
              <figcaption className="border-t border-gold/15 pt-4">
                <span className="font-display text-base font-bold text-charcoal block">
                  {t.name}
                </span>
                <span className="text-xs uppercase tracking-[0.15em] text-charcoal/50">
                  {t.role}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </Section>

      {/* ============================================================ */}
      {/* 7. LOCATION + RESERVATION CTA — split with map                */}
      {/* ============================================================ */}
      <section className="dark-section bg-charcoal text-cream py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact Details */}
          <Reveal className="flex flex-col gap-6">
            <div>
              <span className="eyebrow">Dine With Us</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-cream mt-2">
                The Banjara Hills Outlet
              </h2>
              <span className="hairline mt-3 block w-16" />
            </div>

            <p className="font-sans text-sm sm:text-base text-cream/75 leading-relaxed max-w-md">
              Join us for a royal feast. Located opposite the Hyderabad City Police
              Commissionerate, we offer a luxurious setting to celebrate culinary
              heritage with friends and family.
            </p>

            <div className="flex flex-col gap-5 font-sans text-sm sm:text-base">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/5 text-gold">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                    Address
                  </h4>
                  <p className="mt-1 text-cream/75 leading-relaxed">
                    Road No. 12, Banjara Hills, Venkateswara Colony, Opposite
                    Hyderabad City Police Commissionerate, Hyderabad, Telangana
                    500034
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/5 text-gold">
                  <Phone className="size-5" />
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                    Reservations
                  </h4>
                  <a
                    href={`tel:+91${primaryPhone}`}
                    className="mt-1 block text-lg font-bold text-gold transition-colors hover:text-gold/80"
                  >
                    +91 {primaryPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/5 text-gold">
                  <Clock className="size-5" />
                </span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                    Opening Hours
                  </h4>
                  <p className="mt-1 text-cream/75">
                    {restaurant.hours.summary}
                  </p>
                </div>
              </div>
            </div>

            <CTAButton variant="primary" href="/contact" className="mt-2 w-fit">
              Get Directions
            </CTAButton>
          </Reveal>

          {/* Map */}
          <Reveal delay={0.15}>
            <div className="relative aspect-[16/13] w-full overflow-hidden rounded-2xl border border-gold/25 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] gold-frame">
              <iframe
                title="Google Map - The Nawaab's Restaurant Banjara Hills"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.161111623871!2d78.44192661131707!3d17.40400038341604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9746e01a8c3d%3A0xc39f99332e92e59e!2sRoad%20No.%2012%2C%20Banjara%20Hills%2C%20Hyderabad%2C%20Telangana%20500034!5e0!3m2!1sen!2sin!4v1718967000000!5m2!1sen!2sin"
                className="size-full border-none grayscale-[0.3] contrast-[1.1]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
