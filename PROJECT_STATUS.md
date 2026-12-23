# Project Status — 23 Dec 2026

## Fully implemented & tested now
- Competitor/payment/hosting/database research with dated sources (`documentation/RESEARCH_REPORT.md`)
- Brand/UI-UX brief, sitemap, booking journey, admin workflow (`documentation/DESIGN_BRIEF.md`)
- PostgreSQL schema with double-booking exclusion constraint, holds, payments, refunds, notifications, event enquiries, audit log (`database/schema.sql`)
- Booking-engine core: half-open date overlap, per-night rate overrides, promo savings, hold expiry, unit-count availability — unit-tested (`src/lib/booking-core.mjs`, `tests/`)
- Premium responsive preview: hero + booking widget with live price calculation, apartment cards, amenities, events enquiry, location, FAQ, admin dashboard view with charts. Placeholders labelled; no fake photos/testimonials. **Preview only — no live payment.**

## Awaiting credentials / accounts (Chukwudi to create/approve; Muse guides)
1. Neon account (chukwudi.edosa2@gmail.com) → DATABASE_URL
2. Cloudflare account (chukwudi.edosa2@gmail.com) → R2 bucket `haven-and-hue-media` (may require payment method for R2 activation even within free tier — approve first)
3. Paystack business account → test keys first, then live keys after business verification/settlement bank
4. Google Cloud OAuth client (for Better Auth) → client ID/secret
5. Resend account + domain verification for booking emails; Termii + WhatsApp Business only if/when approved (per-message costs)
6. Netlify account (chukwudi.edosa2@gmail.com) for deployment

## Awaiting business information
- Photos/video received 23 Dec 2026 and integrated (Checkpoint 002); still useful: clean tour video without overlays, compound/exterior/kitchen photos
- Confirm 0708 475 7225 is the WhatsApp number; business email still needed. Flyer numbers 0803 123 4567 / 0812 345 6789 excluded as likely placeholders
- Confirm Egypt Road, behind Bridge Park is public on the website; exact map pin
- Units per category, max guests, bed/bath details, confirmed extra amenities
- Check-in/out times, house rules, cancellation/refund policy, fees/taxes, minimum stay
- Two-bedroom original price (if a discount should show), promo end dates
- Event capacity, pricing, rules

## Not yet implemented (next build steps, in order)
Next.js app scaffold wired to Neon/Better Auth → availability API + holds → Paystack test checkout + webhook verification → PDF confirmation → admin CRUD/calendar/analytics on real data → Resend notifications → SEO/sitemap → deployment + full QA (double-booking race, failed/abandoned payment, duplicate webhook, expired hold).
