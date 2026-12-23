# Research Report — 23 Dec 2026

## Competitor lessons (Airbnb, Booking.com, Vrbo, Agoda, Hotels.com, Plum Guide) — adopt, don't copy
1. Search-first hero with dates/guests (Airbnb/Booking) → Haven & Hue booking widget above the fold.
2. Total-price transparency early (Booking.com) → nightly × nights, savings, fees, total before payment; no surprise charges.
3. Photo-led cards + full-screen swipe gallery (Airbnb/Plum Guide) → real photos only, labelled placeholders until supplied.
4. Calendar with unavailable dates greyed + min-stay (Vrbo) → half-open dates, holds, blocked/special-price states.
5. Trust signals without fabrication (Plum Guide curation) → verified amenities, clear policies, real reviews only when they exist.
6. Guest checkout, account optional (Booking.com) → less friction; secure token link to manage booking.
7. Sticky mobile Book bar + WhatsApp (local serviced-apartment practice) → Nigerian guests often confirm on WhatsApp; keep it one tap away.
8. Promo strikethrough + savings (Agoda/Hotels.com) → ₦58,000 → ₦50,000 on 1BR only; no invented 2BR discount.
9. Host/admin calendar + pricing rules (Airbnb host tools) → block dates, seasonal/weekend rates, promos, occupancy/revenue charts.
10. Instant confirmation + PDF/email receipt (all) → Paystack-verified confirmation only, downloadable PDF, admin notified.
11. Location landmarks, not just address (Booking.com) → Barnawa, Bridge Park, Space 2000; exact pin only when verified/approved.
12. Events enquiry separate from instant booking → quote-first flow for the compound.

## Payments: Paystack recommended
Paystack local: 1.5% + ₦100, capped ₦2,000; international 3.9% + ₦100; dedicated virtual account 1% capped ₦300; T+1 settlement; no monthly fee. Flutterwave local: 2% (1.4% + 0.6% platform) + 7.5% VAT on fee, no cap shown; international 4.8%. On ₦150,000 (3 nights 1BR): Paystack ₦2,000 cap vs Flutterwave ₦3,000 + VAT. Sources: paystack.com/pricing; flutterwave.com/ng/pricing (checked via search 23 Dec 2026).

## Hosting / database / storage
- Vercel Hobby: personal/non-commercial only — rejected for live bookings.
- Netlify Free: commercial projects allowed; 300 credits/month hard limit (pauses, no bill); custom domain + SSL.
- Cloudflare Workers Free: 100k req/day, 10ms CPU; Paid $5/mo. R2: 10 GB-mo free, 1M/10M ops, free egress; activation may require payment method.
- Neon Free: 1 GB/project, 100 CU-hours, scale-to-zero and wake on query. Supabase Free: 500 MB, pauses after 1 week inactivity — risky for a booking site with quiet weeks. Neon chosen.
- Resend free email tier for confirmations; Termii/WhatsApp are per-message costs, opt-in only.

## Stack decision
Next.js + TypeScript + Tailwind (Netlify) · Neon PostgreSQL · Better Auth + Google · Cloudflare R2 · Paystack · Resend. Rationale: ₦0 subscriptions at launch, commercial-legal, Nigerian payments, maintainable by one owner, upgrade path $5–$9/mo before any $20 tier.
