# 321Sold Roadmap

This roadmap divides the full 321Sold operation into implementation phases.

## Phase 0: Product Foundation

1. Lock product rules:
   - Phase 1 is discovery-only.
   - Buyers contact sellers directly.
   - The platform does not inspect, broker, escrow, verify condition, or handle payment.
   - Admin can moderate and remove listings.
   - Auctions and payments are Phase 2.
2. Keep reference docs updated:
   - `agent.md`
   - `PRODUCT_PHASES_AND_FILTERS.md`
   - `ARCHITECTURE_PLAN.md`
   - `BACKEND_PLAN.md`

## Phase 1: Frontend Marketplace MVP

1. Clean the Figma-export frontend.
2. Use real URL routes.
3. Build inventory-first homepage.
4. Build category pages:
   - Cars
   - Parts
   - Watches
   - Cool Stuff
5. Build listing detail pages.
6. Build buyer-seller contact/message mock flow.
7. Build saved listings.
8. Build seller listing flow.
9. Build seller dashboard mock.
10. Build admin dashboard mock:
    - Listing status
    - Remove listing
    - Expiry date
    - Email reminder status
11. Implement documented filters:
    - Short visible row
    - `More filters`
    - URL query params
    - Mobile filter panel
12. Run build and polish responsive layouts.

## Phase 2: Scalable App Architecture

1. Decide whether to migrate from Vite to Next.js App Router.
2. Preserve current UI/components during migration.
3. Convert public pages to real shareable/crawlable routes.
4. Prepare server-rendered/cacheable pages:
   - Homepage
   - Category pages
   - Listing detail
   - Seller profile
5. Keep private pages dynamic:
   - Messages
   - Saved listings
   - Seller dashboard
   - Admin dashboard

## Phase 3: Backend MVP

1. Implement modular monolith backend.
2. Add Postgres schema for:
   - Users
   - Sellers
   - Listings
   - Listing media
   - Saved listings
   - Messages
   - Admin actions
   - Listing statuses
   - Listing expiry
   - Email jobs
3. Add auth.
4. Add listing CRUD.
5. Add buyer-seller enquiry/messages.
6. Add admin moderation.
7. Add scheduled listing expiry email jobs.
8. Add image/media upload storage.
9. Replace frontend mock data with API calls.

## Phase 4: Scale Readiness

1. Add cursor pagination.
2. Add indexed filters.
3. Add CDN/object storage for images.
4. Add caching for public pages.
5. Add rate limiting.
6. Add background workers.
7. Add observability:
   - Logs
   - Error tracking
   - Queue/job monitoring
   - Admin audit logs
8. Add search index when needed:
   - Algolia
   - Meilisearch
   - Typesense
   - OpenSearch

## Phase 5: Phase 1 Launch

1. Final QA on buyer browsing.
2. Final QA on seller listing creation.
3. Final QA on contact flow.
4. Final QA on admin removal/status/expiry.
5. Seed initial listings.
6. Deploy.
7. Monitor traffic, errors, search behavior, and listing quality.
8. Improve filters based on real usage.

## Phase 6: Auctions Preparation

1. Add auction data model.
2. Add auction listing type.
3. Add bid ledger.
4. Add auction status lifecycle.
5. Add reserve/minimum bid logic.
6. Add anti-sniping rules.
7. Add real-time bid updates.
8. Add auction close jobs.
9. Add audit logging.
10. Build auction UI.

## Phase 7: Payments

1. Confirm legal/payment-provider model.
2. Validate UAE Stripe Connect or alternative provider support.
3. Add payment intent/checkout flow.
4. Add webhook handling.
5. Add payment state records.
6. Add refunds/disputes/payout records.
7. Connect payments to auction winner flow.
8. Add admin/payment audit screens.

## Phase 8: Mature Marketplace

1. Seller verification.
2. Better listing quality controls.
3. Advanced analytics.
4. Paid/promoted listings if needed.
5. Notification preferences.
6. Search ranking improvements.
7. Fraud/risk monitoring.
8. Possible service extraction only if scale demands it.
