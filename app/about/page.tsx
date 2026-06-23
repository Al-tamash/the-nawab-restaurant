import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/site/section";
import { Ornament } from "@/components/site/ornament";
import { CTAButton } from "@/components/site/CTAButton";
import { Reveal } from "@/components/site/motion";
import { ShieldCheck, Heart, Award } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: <Award className="size-6 text-gold" />,
      title: "Authenticity",
      desc: "We never cut corners. Time-honored cooking methods, brass handis, and hand-ground spices define our kitchen.",
    },
    {
      icon: <ShieldCheck className="size-6 text-gold" />,
      title: "Quality",
      desc: "Sourcing premium cuts of meat, long-grain aged basmati rice, and organic fresh produce daily to ensure perfect flavors.",
    },
    {
      icon: <Heart className="size-6 text-gold" />,
      title: "Hospitality",
      desc: "Welcoming every diner like royalty. We honour the classical Nawabi tradition of generous &lsquo;Mehmaan Nawazi&rsquo;.",
    },
  ];

  const galleryImages = [
    { url: "/restaurant-img/s1.png", alt: "Authentic Mutton Dum Biryani in clay pot" },
    { url: "/restaurant-img/s7.png", alt: "Royal ambiance of the main dining hall" },
    { url: "/restaurant-img/s2.png", alt: "Charcoal charred Seekh Kebabs" },
    { url: "/restaurant-img/s8.png", alt: "Royal MUGHlai dining tablescape" },
    { url: "/restaurant-img/s5.png", alt: "Saffron Double Ka Meetha bread pudding" },
    { url: "/restaurant-img/outer-img-square-night.png", alt: "The Nawaab's Restaurant outer facade at night" },
  ];

  return (
    <div className="flex flex-col w-full bg-paper min-h-screen">
      <PageHeader
        eyebrow="Our Story"
        title="The Nawabi Heritage"
        image="/restaurant-img/s9.png"
      />

      {/* Story & Heritage Section */}
      <Section className="bg-paper">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal className="flex flex-col gap-5">
            <span className="eyebrow">Established 2010</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
              Honoring A Legacy of Taste &amp; Tradition
            </h2>
            <span className="hairline block w-16" />
            <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-relaxed">
              The story of The Nawaab&rsquo;s Restaurant began with a singular vision: to preserve and celebrate the culinary legacies of the royal Nizam courts of Hyderabad. Deeply rooted in history, our kitchen respects the time-honoured techniques of slow-cooking on &ldquo;dum&rdquo;, using heavy brass handis sealed with wheat dough. Every spice blend is roasted and stone-ground by hand under the watchful eye of our head khansamah.
            </p>
            <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-relaxed">
              We retrieve ancestral recipes that blend Persian, Turkish, and Mughlai influences with the native Telugu spices, creating the distinct, rich depth of flavour that Hyderabad is celebrated for. Eating at The Nawaab&rsquo;s is not just a meal — it is a transportive journey into a bygone era of royal indulgence.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gold/20 shadow-[0_30px_60px_-25px_rgba(17,17,17,0.4)] gold-frame">
              <img
                src="/restaurant-img/s11.png"
                alt="Mughlai Kitchen"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Values Section (dark) */}
      <section className="relative dark-section bg-charcoal text-cream py-20 sm:py-24 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(247,166,31,0.12), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="flex flex-col items-center text-center mb-14 gap-3">
            <span className="eyebrow">Our Foundation</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream">
              Pillars of Excellence
            </h2>
            <span className="hairline w-24" />
            <p className="max-w-xl text-sm sm:text-base text-cream/70 leading-relaxed">
              We honour our heritage through uncompromising commitment to these core ideals.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, idx) => (
              <Reveal
                key={idx}
                delay={idx * 0.1}
                className="group flex flex-col items-center text-center rounded-2xl border border-gold/15 bg-white/[0.03] p-8 backdrop-blur-sm transition-all duration-500 hover:border-gold/40 hover:bg-white/[0.06]"
              >
                <div className="mb-5 flex size-16 items-center justify-center rounded-full border border-gold/25 bg-gold/5 transition-all duration-500 group-hover:bg-gold group-hover:text-charcoal">
                  {v.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-gold mb-2">
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed text-cream/70">{v.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Chef Highlight Section */}
      <Section className="bg-paper">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal className="relative aspect-[4/3] lg:order-2 rounded-2xl overflow-hidden border border-gold/20 shadow-[0_30px_60px_-25px_rgba(17,17,17,0.4)] gold-frame">
            <img
              src="/restaurant-img/s12.png"
              alt="Ustad Khansamah Chef"
              className="w-full h-full object-cover"
            />
          </Reveal>
          <Reveal delay={0.15} className="flex flex-col gap-5 lg:order-1">
            <span className="eyebrow">The Master Khansamah</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal">
              Ustad Chef Ahmed Khan
            </h2>
            <span className="hairline block w-16" />
            <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-relaxed">
              Leading our culinary team is Ustad Chef Ahmed Khan, a custodian of authentic Nawabi recipes with over 35 years of experience in royal kitchens. Having spent decades mastering the chemistry of spices and the delicate mechanics of clay ovens, Chef Khan ensures every batch of Biryani matches the exacting standards of our ancestors.
            </p>
            <blockquote className="border-l-2 border-gold pl-5 italic font-display text-lg text-charcoal/85">
              &ldquo;Mughlai cuisine is a language of patience. You cannot rush the charcoal embers. You cannot skip the mortar-pestle grind. Our guests come to taste history, and that is what we serve.&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </Section>

      {/* Gallery Section */}
      <section className="bg-warm-white border-y border-gold/15 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="flex flex-col items-center text-center mb-12 gap-3">
            <span className="eyebrow">Visual Feast</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal">
              The Nawaab&rsquo;s Gallery
            </h2>
            <span className="hairline w-24" />
            <p className="max-w-xl text-sm sm:text-base text-charcoal/70 leading-relaxed">
              A visual glimpse into our plates, spices, and the passionate hands cooking behind the scenes.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryImages.map((img, idx) => (
              <Reveal
                key={idx}
                delay={(idx % 3) * 0.08}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/15 shadow-[0_18px_40px_-28px_rgba(17,17,17,0.45)]"
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                  <div>
                    <span className="eyebrow text-gold text-[10px]">The Nawaab&rsquo;s</span>
                    <p className="font-display text-cream text-lg font-semibold mt-1">
                      {img.alt}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 flex flex-col items-center gap-4 text-center">
            <Ornament />
            <CTAButton variant="primary" href="/menu">
              Explore the Full Menu
            </CTAButton>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
