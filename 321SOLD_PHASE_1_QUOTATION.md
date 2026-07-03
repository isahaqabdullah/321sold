# 321Sold Phase 1 Quotation

Prepared for: 321Sold  
Date: July 2026  
Currency: AED

## Quotation Summary

This quotation covers the Phase 1 development of the 321Sold marketplace website as described in the separate Phase 1 Scope of Work document.

Phase 1 will deliver a live discovery marketplace where buyers can browse and enquire, sellers can create and manage listings, and admins can moderate listings and monitor listing expiry workflows.

## Development Cost

| Item | Cost |
|---|---:|
| Phase 1 website design implementation, development, setup, deployment, and handover | **AED 7,000** |

The development cost does not include third-party tool subscriptions, paid provider usage, domain registration, paid assets, SMS charges, or future feature phases.

## Suggested Payment Terms

| Milestone | Amount |
|---|---:|
| 50% project kickoff | AED 3,500 |
| 50% on Phase 1 completion and deployment | AED 3,500 |
| **Total** | **AED 7,000** |

## Estimated Timeline

Estimated delivery timeline: **4-6 weeks** from kickoff.

This assumes:

- Required account access is provided on time.
- Feedback is shared promptly.
- Final brand name, logo, domain, and legal copy are provided before deployment.
- The approved Phase 1 scope does not materially change during development.

## Estimated Monthly Tool Costs

The tools below are third-party services billed directly by their providers. Costs may vary depending on traffic, number of users, email volume, storage usage, and provider pricing changes.

AED estimates use `1 USD = 3.6725 AED`, rounded.

| Tool / Service | Purpose | Estimated Monthly Cost |
|---|---|---:|
| Vercel Pro | Website hosting, deployment, CDN, scheduled jobs | ~AED 73 per developer |
| Supabase Pro | Main Postgres database | ~AED 92+ |
| Cloudflare R2 | Listing image and file storage | AED 0 early, then usage-based |
| Resend Free | Up to 3,000 emails/month | AED 0 |
| Resend Pro | Up to 50,000 emails/month if needed | ~AED 73 |
| Upstash Redis Free | Basic rate limiting, caching, and duplicate job prevention | AED 0 |
| Sentry Free | Basic error monitoring | AED 0 |

## Expected Monthly Running Cost

| Setup | Estimated Monthly Cost |
|---|---:|
| Lean launch using mostly free tiers | ~AED 165/month |
| Practical launch with paid email allowance and usage buffer | ~AED 239-312/month |

These are estimated tool costs only. They do not include the one-time Phase 1 development cost.

## Optional Tools Not Included At Launch

These tools are intentionally not included in Phase 1 to keep launch cost controlled. They can be added later when usage proves they are needed.

| Optional Tool | Why It May Be Added Later | Tradeoff Of Not Including In Phase 1 |
|---|---|---|
| Algolia / Typesense | Advanced search quality, typo tolerance, ranking, and search analytics | Launch search will use the database. This is acceptable early, but less advanced for large-scale search. |
| Amazon SES | Lower-cost email sending at very high volume | Resend is simpler for launch but can become more expensive at high email volume. |
| Trigger.dev / Inngest | More reliable background jobs, retries, and job history | Basic scheduled jobs are enough for Phase 1, but complex workflows will need better tooling later. |
| Paid Sentry | More monitoring history, team features, and higher error volume | Free monitoring is enough for launch but less powerful when traffic grows. |
| Paid Redis / Higher Upstash Plan | Higher limits and stronger production guarantees | Free/basic Redis is enough early but has lower limits. |
| Vercel Enterprise | Enterprise SLA, advanced security, and priority support | Vercel Pro is enough for launch, but enterprise support is not included. |

## Exclusions

This quotation does not include:

- Auctions or bidding.
- Payments or escrow.
- Delivery or logistics.
- Item inspection or verification.
- Seller KYC.
- Advanced fraud detection.
- Native mobile apps.
- Ongoing monthly support or maintenance.
- Third-party subscription fees.
- Provider overage charges.

## Validity

This quotation is valid for **14 days** from the date above. Any material change to scope, timeline, or third-party requirements may require a revised quote.
