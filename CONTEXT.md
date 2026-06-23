# CONTEXT — The Nawaab's Restaurant (Website)

A glossary of the terms used in this project. This file holds domain
language only — no implementation details, no specs.

## Glossary

- **Restaurant** — "The Nawaab's Restaurant", a multi-location Hyderabadi /
  Nawaabi-cuisine restaurant headquartered in Banjara Hills, Hyderabad.
- **Branch** (a.k.a. **Location**) — One physical restaurant outlet. Each
  Branch has its own name, address, phone, and is shown as its own map.
  The flagship Branch is Banjara Hills. There are 3–4 Branches total.
  (Banjara Hills is the only one with confirmed details so far; the rest
  are placeholders pending the owner's data.)
- **Menu** — The complete catalogue of food/drink items the Restaurant
  serves, grouped into Categories. Source of truth is a 24-page PDF the
  owner will provide as typed text.
- **Category** — A named grouping within the Menu (e.g. Starters, Biryani,
  Curries, Desserts). Used for filtering on the Menu page.
- **Item** — A single dish/drink on the Menu. Has a name, an optional
  description, and a price (₹). May be flagged vegetarian.
- **Signature Dish** — A small number of Items (3–4) promoted on the Home
  page to represent the Restaurant (e.g. Hyderabadi Biryani, kebab).
- **Tagline** — A short marketing line for the Restaurant (e.g. "Royal
  Nawaabi Flavours of Hyderabad"). Placeholder until owner confirms.
- **Opening Hours** — When a Branch is open. Placeholder default:
  11:00 AM – 11:00 PM, all days, until owner confirms.

## Notes on scope

- This is a **brochure website**: information + menu + contact. No online
  ordering, no payment, no table booking in v1.
- Branch details (address/phone/hours) other than Banjara Hills are
  placeholders to be filled in by the owner.
