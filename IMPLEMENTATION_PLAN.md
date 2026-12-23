# Implementation Plan — Haven & Hue (plain English)

How to read: each phase says what it is, why it matters, what you do, and how we know it works.
Status labels: Not Started · In Progress · Completed · Tested · Blocked.

## Phase A — Project Foundation · Completed
Objective: one organised folder everything lives in. Built: docs, structure, env template, gitignore, tests/preview scripts. Why: nothing gets lost; we can resume anytime. You do: nothing. Test: folder + docs exist; `npm test` runs. Problems: none. Est: done 23 Dec 2026.

## Phase B — UI/UX Design · Completed (brief + preview) / In Progress (real photos)
Objective: premium look that makes booking effortless. Built: research, brand (forest green/ivory/beige/gold/charcoal; Playfair Display + Manrope), homepage/apartment/booking/admin designs as preview. Why: trust + direct bookings. You do: send real photos/video; approve look. Test: mobile + desktop preview review. Problem: placeholders until photos arrive — never fake property images.

## Phase C — PostgreSQL Database (Neon) · Blocked on account
What is PostgreSQL? The memory of the business: apartments, bookings, payments. Why: without it, availability can't be trusted. Built already: full schema (`database/schema.sql`) incl. a database rule that physically prevents double-booking the same unit. You do: create Neon account (chukwudi.edosa2@gmail.com) with Muse guiding; paste connection string only into secure env settings, never chat/docs. Test: insert/read a test apartment + booking; overlapping booking rejected by DB. Est: 1 session after account.

## Phase D — Authentication (Better Auth + Google) · Blocked on Google OAuth client
What: secure admin login; customers may book as guests, Google optional. Admin = chukwudi.edosa2@gmail.com only after Google verifies ownership. Test: admin route blocked when logged out; login/logout/session expiry. Est: 1 session.

## Phase E — Cloudflare R2 Storage · Blocked on account (+ possible payment-method step)
What: storage for photos/video with free delivery. Account email: chukwudi.edosa2@gmail.com. Bucket: `haven-and-hue-media`. Uploads admin-only via signed URLs; type/size limits. Test: upload/retrieve/delete test image; public read, private write. Note: R2 free tier is generous (10 GB) but activation may ask for a payment method — we stop and get your approval first; no paid plan without consent.

## Phase F — Booking Engine · Core Completed & Tested; API In Progress
Built/tested: nights, half-open overlap (checkout day can host next check-in), per-night/seasonal/weekend rates, promo savings, holds with expiry, unit-count availability. Next: server API + transactional hold→confirm so two guests can't win the same dates. Test: race test with simultaneous checkouts.

## Phase G — Payments (Paystack) · Blocked on Paystack account
Why Paystack: local 1.5% + ₦100 capped ₦2,000 vs Flutterwave 2% uncapped (+VAT on fee). Flow: hold → Paystack checkout (card/transfer/USSD) → server verifies amount + webhook signature → only then confirmed. Test mode first: success, failure, abandoned, duplicate webhook, refund. Never store card details.

## Phase H — Admin Dashboard · Preview Completed; real data pending C/D
Overview cards, charts (bookings/revenue/occupancy/ADR/LOS/cancellations), booking management + CSV export, calendar blocking/pricing/min-stay, property/media management, event enquiries. All figures from real DB records; preview sample numbers are labelled sample.

## Phase I — Notifications & PDF · Not Started (needs Resend/domain; SMS/WhatsApp optional paid)
Branded PDF confirmation (reference, dates, breakdown, paid total, policies), email to guest + admin, pre-arrival reminder, cancellation/refund notices, delivery log + retries. Notification failure never cancels a paid booking.

## Phase J — Testing & Security · Partially Completed (core tests)
Full QA matrix in `documentation/QA_CHECKLIST.md`: double-booking, payments, holds, auth, XSS/SQLi/input validation, rate limiting, mobile sizes, PDF, persistence. HTTPS, hashed passwords (via Better Auth), env secrets, audit logs, backups (Neon restore + scheduled export).

## Phase K — Deployment · Not Started (needs Netlify account)
Netlify Free (commercial allowed; 300 credits/mo, pauses rather than bills) or Cloudflare. Vercel Hobby rejected (non-commercial). Env vars in host dashboard, webhook URLs registered, production smoke tests before announcing.

## Phase L — Launch & Maintenance · Not Started
Launch checklist, admin guide, monitoring, backup routine, price/promo calendar, review collection (only real reviews), future: channel sync, loyalty, multi-property.

### Customer journey
Discover (search/social/WhatsApp) → apartment page (photos, price, calendar) → dates/guests → transparent total → guest details → Paystack → confirmation + PDF + email → pre-arrival info → stay → real review request.
### Admin workflow
Login (Google) → dashboard alerts → bookings/calendar/pricing → event enquiries → payouts/refunds → monthly report export.
### Sitemap
/ · /apartments · /apartments/one-bedroom · /apartments/two-bedroom · /book · /booking/[secure-token] · /events · /location · /faq · /policies/* · /admin/*
