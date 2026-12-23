# Cost Tracker (checked 23 Dec 2026; re-verify before signup)

Target: ₦0 recurring infrastructure at launch. Transaction fees are not subscriptions and cannot be ₦0.

| Service | Purpose | Plan | Free allowance | Potential charges | Billing / upgrade trigger |
|---|---|---|---|---|---|
| Netlify | Hosting (Next.js + functions + webhooks) | Free | 300 credits/mo, custom domain + SSL, **commercial use allowed** | Sites pause when credits run out (no surprise bill) | Personal $9/mo if traffic/deploys exceed credits |
| Cloudflare Workers/Pages (alt.) | Hosting alternative | Free | 100k req/day, 10ms CPU/req | Workers Paid $5/mo minimum | If Netlify credits bite or CPU limits hit |
| Vercel | — REJECTED for live business | Hobby | Generous, but **personal/non-commercial only** | Pro from $20/mo | Only if paying for Pro |
| Neon | PostgreSQL | Free | 1 GB/project, 100 CU-hours/mo, scales to zero, wakes on query | Pay-as-you-go beyond allowance | Storage/compute/egress growth; no card to start |
| Supabase (alt.) | PostgreSQL | Free | 500 MB, 2 active projects | Pro $25/mo | Pauses after 1 week inactivity — why Neon preferred |
| Cloudflare R2 | Photos/video | Pay-as-you-go w/ free tier | 10 GB-mo, 1M Class A, 10M Class B, free egress | ~$0.0185/GB-mo beyond free (from 1 Jan 2027) | **May require payment method to activate** — approve before enabling |
| Paystack | Payments | No monthly fee | Free integration, T+1 settlement | Local 1.5% + ₦100 capped ₦2,000 (e.g. ₦850 on ₦50,000; ₦2,000 cap on ₦150,000); intl 3.9% + ₦100; DVA transfer 1% capped ₦300. VAT/taxes may apply — confirm on settlement | Per successful transaction only |
| Flutterwave (alt.) | Payments | No monthly fee | — | Local 2% + 7.5% VAT on fee, no cap shown (₦1,000 on ₦50,000; ₦3,000 on ₦150,000); intl 4.8% | Why Paystack is recommended |
| Better Auth + Google OAuth | Admin/customer sign-in | Free / open source | — | None expected | Google Cloud project required |
| Resend | Transactional email | Free | ~3,000/mo, 100/day | Paid tiers beyond | Domain verification for branded sender |
| Termii SMS / WhatsApp Business | Notifications | Pay per message | No meaningful free production tier assumed | Per SMS/template message | Only with explicit approval + consent/templates |
| Domain | havenandhue.* | Registrar | — | Yearly domain fee (only unavoidable cash cost for a branded domain) | Optional at first: free host subdomain |

## Honest summary
- Development/testing: ₦0.
- Live launch on free tiers: ₦0/month subscriptions possible (Netlify + Neon + R2 free tier + Resend free), **plus** Paystack % per booking, **plus** optional domain, **plus** SMS/WhatsApp per message if enabled.
- First likely paid upgrade: Netlify Personal ($9) or Cloudflare Workers Paid ($5) if traffic grows — cheaper than Vercel Pro ($20).
