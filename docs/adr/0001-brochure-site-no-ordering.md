# ADR 0001 — Brochure website, no online ordering in v1

- **Status:** Accepted
- **Date:** 2026-06-21

## Context

The Nawaab's Restaurant wants a website. The owner (not technical) is
building this fresh. The realistic options for scope were:

1. Brochure site (info + menu + contact) — no transactions.
2. Add table booking (form → phone/email confirmation, no payment).
3. Add online ordering (cart + checkout + payment gateway).
4. Booking + ordering combined.

## Decision

**v1 will be a brochure site (option 1): information, full menu, and
multi-branch contact.** No online ordering, no table booking, no payment,
no authentication.

## Rationale

- The owner confirmed option 1 directly during the design interview.
- Ordering/booking add large surface area: payment gateway integration,
  order management, admin UI, order-routing to branches, and ongoing
  maintenance — disproportionate effort for a first release.
- A clean brochure site that showcases the 24-page menu and 3–4 branches
  delivers most of the immediate value and can ship fast.

## Consequences

- No cart, no checkout, no auth, no backend/database required for v1.
  The site can be fully static / server-rendered with no server actions.
- "Contact" CTAs will route to phone (`tel:`) and a map, not a cart.
- If ordering is wanted later, it becomes a separate v2 effort
  (likely behind an ADR of its own). Data structures (Item, Menu) are
  kept typed so they can support a cart later with minimal rework.

## Alternatives considered

- Options 2, 3, 4 above — rejected for v1 per owner's decision and
  effort/value trade-off.
