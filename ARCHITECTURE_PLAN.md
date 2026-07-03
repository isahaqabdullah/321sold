# Architecture Plan

This document captures the recommended long-term architecture for 321Sold. The goal is to keep the current marketplace MVP moving quickly while making sure the product can grow into high-traffic browsing, large listing volume, auctions, payments, messaging, seller tools, and moderation without a major rewrite.

## Recommended Approach

Build 321Sold as a scalable modular monolith first, not as microservices on day one.

A modular monolith keeps one deployable application and one primary data model while enforcing clear internal boundaries between domains. This is the right starting point because it avoids distributed-system complexity while still preparing the codebase for future extraction if one area, such as search, auctions, or payments, needs its own service later.

The key rule is to design strong module boundaries now:

- Listings and catalog
- Users and authentication
- Saved listings
- Buyer-seller messaging
- Seller dashboard
- Auctions
- Payments
- Notifications
- Admin and moderation

Each module should own its domain rules, data access, validation, and public interfaces. Other modules should call those interfaces instead of reaching into internal implementation details.

## Frontend Direction

The current Vite SPA is useful for the frontend MVP, but the production marketplace should move toward Next.js App Router before serious backend integration.

Marketplace pages need strong SEO, fast first paint, shareable URLs, and cacheable listing pages. Public pages such as the homepage inventory, category pages, search result pages, listing detail pages, and seller profiles should be server-rendered or statically/cached where possible. Interactive features such as filters, saved buttons, messaging, and dashboard actions can stay client-side where needed.

Use Next.js Server Components for data-heavy public pages and Client Components only for interactive UI. This keeps client JavaScript smaller and lets the server fetch data close to the source.

Reference: [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)

## Backend and Data Direction

Use Postgres as the canonical source of truth.

Postgres should store users, sellers, listings, listing media, saved listings, conversations, messages, seller dashboard metrics, auction records, bids, payment records, moderation states, and audit logs.

Design early for listing volume:

- Cursor pagination instead of offset pagination for listing feeds.
- Indexed filters for category, status, location, price, year, mileage, brand, condition, seller, and created date.
- A listing-card read model optimized for browse grids.
- Immutable audit/event tables for sensitive flows such as bids, payment state changes, moderation, and seller verification.
- Soft deletion and state transitions for listings instead of destructive deletes.

Start with Postgres-backed filtering and basic search. Add a dedicated search system later when search complexity or listing volume requires it. Search should be treated as a derived index, not the source of truth.

Reference: [PostgreSQL text search indexes](https://www.postgresql.org/docs/current/textsearch-indexes.html)

## Infrastructure Direction

The production architecture should include:

- Next.js frontend and backend-for-frontend layer.
- Postgres for primary transactional data.
- Object storage and CDN for listing images, documents, and message attachments.
- Redis for caching, rate limits, sessions, lightweight queues, auction timers, and real-time coordination.
- Background workers for image processing, email, SMS, push notifications, auction closing, payment reconciliation, and search indexing.
- Search index such as Algolia, Meilisearch, Typesense, or OpenSearch when browse/search needs outgrow Postgres.
- Observability from the start: structured logs, error tracking, request tracing, queue metrics, payment webhook logs, and audit trails.

The app should be cache-aware:

- Public listing and category pages should cache aggressively with safe revalidation.
- Private pages such as messages, saved listings, and dashboards should be uncached or user-scoped.
- Listing updates, moderation changes, auction bids, and payment events should trigger cache invalidation where needed.

## Future Auctions

Auctions should be modeled as their own subsystem linked to listings, not just as a listing status.

Auction requirements:

- Server-authoritative clock.
- Immutable bid ledger.
- Transactional bid validation.
- Idempotent bid submission.
- Reserve price, bid increments, and minimum next bid rules.
- Anti-sniping extension rules.
- Real-time bid updates through WebSocket or server-sent events.
- Background job to close auctions and select winners.
- Audit trail for every bid, extension, cancellation, and winner decision.

Auction writes must be handled carefully. Never rely on frontend state to determine the winning bid or auction status.

## Future Payments

Payments should be designed as an event-driven subsystem.

Payment requirements:

- Store payment provider IDs locally.
- Process provider webhooks idempotently.
- Keep payment intents, charges, transfers, refunds, disputes, fees, and payout states as separate records.
- Never trust frontend payment completion state.
- Keep a clear audit trail for every state change.
- Separate platform fees from seller payouts.

If Stripe is used, validate the UAE marketplace flow before implementation. Stripe Connect has specific limitations for UAE platforms and connected accounts, so the exact charge type and onboarding flow must be confirmed before building payments.

Reference: [Stripe Connect Express accounts](https://docs.stripe.com/connect/express-accounts)

## Implementation Principles

- Build the frontend MVP cleanly first with mock data and stable interfaces.
- Keep backend contracts explicit before implementing backend code.
- Avoid heavy dependencies unless they solve a real scaling or correctness problem.
- Prefer boring, proven infrastructure until scale requires specialization.
- Keep modules independent enough that auctions, payments, or search can later be extracted without rewriting the whole app.
- Prioritize correctness for money, bids, identity, and moderation over UI convenience.

## Suggested Phases

1. Finish the browse-first frontend MVP with mock data, responsive layouts, and realistic marketplace flows.
2. Migrate the frontend shell to Next.js App Router before connecting the real backend.
3. Implement the modular backend with Postgres, auth, listings, saved listings, messages, and seller dashboard.
4. Add production media handling with object storage and CDN.
5. Add search indexing when listing volume or filter complexity requires it.
6. Add payments after provider/legal flow is confirmed.
7. Add auctions after payment, identity, audit logging, and notification foundations are stable.
