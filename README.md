# Haven & Hue — Booking Platform

Premium short-let apartments in Barnawa, Kaduna, Nigeria (near Bridge Park and Space 2000).
Tagline: **Your Space. Your Comfort. Your Stay.**

## Status (23 Dec 2026) — Checkpoint 001
Foundation, research, design brief, database schema, tested booking-engine core, and a premium customer + admin **preview** are complete.
This is **not yet a live production booking system**: no real payments can be taken until the accounts/credentials and business details in `PROJECT_STATUS.md` are supplied and the Next.js app is wired to Neon + Paystack + R2 and tested end-to-end. The preview is clearly labelled and never presented as live.

## Confirmed business facts (do not invent beyond these)
- One-Bedroom: was ₦58,000/night, promo **₦50,000/night** (~13.8% off).
- Two-Bedroom: promo **₦70,000/night** (original price not provided — no discount shown).
- Amenities confirmed: 24/7 electricity with solar + generator backup, fast FibreX internet, Smart TV with Netflix, spacious compound/yard suitable for event enquiries, Barnawa location near Bridge Park & Space 2000.
- NOT confirmed (admin-editable, hidden until confirmed): pool, gym, AC, parking, security, kitchen spec, occupancy, check-in/out times, exact address, phone/WhatsApp, cancellation policy, unit counts (provisional: 1 unit per category).

## Chosen stack (zero-cost-first, commercial-legal)
Next.js + TypeScript + Tailwind · Neon PostgreSQL · Better Auth (Google) · Cloudflare R2 media · Paystack payments · Resend email · Netlify Free hosting (commercial allowed) with Cloudflare as alternative. Vercel Hobby is rejected: personal/non-commercial only. See `documentation/RESEARCH_REPORT.md` and `COST_TRACKER.md`.

## Run the preview / tests
```bash
npm test                 # booking-engine unit tests (Node built-in runner, no install needed)
npm run preview          # serves preview/ at http://localhost:4173
```

## Accounts (never put secrets in this repo)
- Cloudflare (R2): chukwudi.edosa2@gmail.com
- Other developer registrations + initial admin identity: chukwudi.edosa2@gmail.com (admin role only after verified Google sign-in)
- Copy `.env.example` to `.env.local` locally / set values in the host dashboard. Never commit `.env*` except `.env.example`.
