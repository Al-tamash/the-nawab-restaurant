"use client";

import { useState, useMemo } from "react";
import { categories, type Category } from "@/lib/data/menu";
import { Section } from "@/components/site/section";
import { PageHeader } from "@/components/site/PageHeader";
import { MenuItemCard } from "@/components/site/menu-item-card";
import { Reveal } from "@/components/site/motion";
import { Search, Flame, X } from "lucide-react";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Categories list with an 'All' option
  const tabs = useMemo(() => {
    return [{ id: "all", name: "All" }, ...categories];
  }, []);

  // Filter items based on active tab and search query
  const filteredCategories = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return categories
      .map((cat) => {
        if (selectedCategory !== "all" && cat.id !== selectedCategory) {
          return null;
        }

        const matchedItems = cat.items.filter((item) => {
          if (!query) return true;
          return (
            item.name.toLowerCase().includes(query) ||
            (item.description && item.description.toLowerCase().includes(query))
          );
        });

        if (matchedItems.length === 0) return null;

        return { ...cat, items: matchedItems };
      })
      .filter((cat): cat is Category => cat !== null);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="flex flex-col w-full bg-paper min-h-screen">
      <PageHeader
        eyebrow="The Royal Feast"
        title="Our Culinary Menu"
        intro="Indulge in authentic recipes prepared with slow-dum methods and rich spices, passed down from Nawabi court chefs."
        image="/restaurant-img/s8.png"
      />

      {/* Filter & Search Bar */}
      <section className="sticky top-20 lg:top-24 z-40 bg-cream/95 backdrop-blur-md border-b border-gold/15 py-4 shadow-sm">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="w-full md:w-auto overflow-x-auto no-scrollbar scroll-smooth flex items-center gap-2 pb-1 md:pb-0">
            {tabs.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-4 py-2 text-xs font-sans font-bold uppercase tracking-[0.15em] rounded-full border transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-gold text-charcoal border-gold shadow-md shadow-gold/20"
                      : "bg-warm-white text-charcoal/70 border-charcoal/10 hover:border-gold/50 hover:text-gold"
                  }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-charcoal/40" />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-warm-white border border-charcoal/15 rounded-full pl-10 pr-9 py-2.5 text-sm text-charcoal placeholder-charcoal/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-gold transition-colors"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Menu List */}
      <Section className="py-12 sm:py-16">
        {filteredCategories.length > 0 ? (
          <div className="flex flex-col gap-14 sm:gap-20">
            {filteredCategories.map((category) => (
              <Reveal key={category.id} className="scroll-mt-36">
                {/* Category Header */}
                <div className="mb-7 flex flex-col items-center text-center gap-2">
                  <div className="flex items-center gap-3">
                    <span className="hairline w-8 sm:w-12" />
                    {category.id === "biryani" && <Flame className="size-5 text-gold" />}
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal">
                      {category.name}
                    </h2>
                    <span className="hairline w-8 sm:w-12" />
                  </div>
                  {category.blurb && (
                    <p className="font-sans text-xs sm:text-sm italic text-charcoal/60 leading-relaxed max-w-xl">
                      {category.blurb}
                    </p>
                  )}
                </div>

                {/* Items Grid */}
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-1 bg-warm-white rounded-2xl border border-gold/15 p-6 sm:p-10 shadow-[0_18px_40px_-30px_rgba(17,17,17,0.4)]">
                  {category.items.map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-warm-white rounded-2xl border border-gold/15 p-8 max-w-md mx-auto mt-8">
            <Search className="size-10 text-gold/40 mx-auto mb-4" />
            <p className="font-display text-lg font-bold text-charcoal">
              No dishes found
            </p>
            <p className="font-sans text-sm text-charcoal/60 mt-1">
              Nothing matches &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-charcoal hover:bg-gold/90 transition-colors cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        )}
      </Section>
    </div>
  );
}
