# Haven & Hue — Free Account Setup Guide (beginner-friendly)
Decision 23 Dec 2026: custom platform, free hosting (not WordPress/Elementor).
Rule: no paid plan, no card details in chat. Stop and ask Muse if any site asks for payment.

## Which email where
- ALL accounts + admin login: chukwudi.edosa2@gmail.com (owner decision 23 Dec 2026, supersedes earlier split)

## Step 1 — Neon (database, free)
1. Go to neon.tech → Sign up with Google → chukwudi.edosa2@gmail.com
2. Create project: name `haven-and-hue`, region closest to Nigeria (EU West / London if offered)
3. Choose Free plan. Do NOT enter a card.
4. Copy the connection string it shows (starts with postgresql://) — keep it private, do NOT paste it in chat. Muse will tell you where to put it securely.
Expected result: empty database ready for the booking tables.

## Step 2 — Netlify (website hosting, free)
1. Go to netlify.com → Sign up with Google → chukwudi.edosa2@gmail.com
2. Choose Free/Starter plan. No card.
Expected result: account ready to deploy the site.

## Step 3 — Paystack (payments, test mode first)
1. Go to paystack.com → Create account with chukwudi.edosa2@gmail.com, business name Haven & Hue Apartments, country Nigeria
2. Complete email verification. Business/KYC verification is needed before LIVE payments — test mode works before that.
3. In Settings → API Keys & Webhooks you will see Test keys. Never paste secret keys in chat.
Expected result: test checkout can be built safely with fake cards.

## Step 4 — Google sign-in (admin login)
Admin login uses your Google account chukwudi.edosa2@gmail.com via Better Auth.
Muse prepares the exact clicks when we reach that phase; nothing to do now.

## Step 5 — Cloudflare (media, later, only if needed)
Sign up at cloudflare.com with chukwudi.edosa2@gmail.com.
R2 storage activation may ask for a payment method even on the free tier — STOP and ask Muse first. We can launch without R2 (photos ship with the site).

## What Muse does next (no action needed from you)
- Build the real Next.js site in Design 3 style
- Wire database, availability, holds, Paystack test checkout + webhook
- Login-only admin dashboard (bookings, calendar, prices)
- Full testing before any live payment key is used
