# 321Sold Phase 1 Scope of Work

Prepared for: 321Sold  
Date: July 2026

## Project Overview

321Sold Phase 1 will be built as a premium marketplace website for cars, car parts, watches, and automotive lifestyle items. The goal of this phase is to launch a polished discovery platform where buyers can find listings and contact sellers directly.

Phase 1 is not a transaction platform. The website will not handle payments, escrow, delivery, inspection, brokerage, or auction bidding in this phase.

## Phase 1 Objective

The objective is to deliver a live, responsive website where:

- Buyers can browse, search, filter, save, and enquire about listings.
- Sellers can create and manage listings.
- The website owner can review, moderate, remove, and monitor listings.
- Automated emails can remind sellers about listing status and expiry.
- The platform is technically structured so auctions, payments, advanced search, and other future features can be added later.

## Included In Phase 1

### Website Pages

- Homepage / browse page.
- Cars category page.
- Parts category page.
- Watches category page.
- Cool Stuff category page.
- Listing detail page.
- Sell / create listing page.
- Login and signup pages.
- User profile page.
- Saved listings page.
- Messages page.
- Seller dashboard.
- Admin dashboard.
- About / trust page.
- Contact / concierge support page.

### Buyer Features

- Browse all active listings.
- Search and filter listings.
- View listing details, images, specifications, price, and seller information.
- Save and remove saved listings.
- Contact or enquire with a seller.
- View buyer-seller messages linked to listings.

### Seller Features

- Create a listing.
- Add listing details, price, category, and photos.
- Manage listings as draft, pending review, active, sold, or expired.
- View seller dashboard statistics such as active listings, views, enquiries, and saves.
- Receive listing status and expiry-related email notifications.

### Admin Features

- View marketplace listings.
- Review listing status.
- Remove listings when needed.
- View expiry dates and seller/contact details needed for moderation.
- Monitor automated listing emails such as expiring soon, expired, removed, and renewed.

### Email Notifications

Phase 1 includes basic transactional email workflows for:

- Listing published / active status.
- Listing expiring soon.
- Listing expired.
- Listing removed.
- Listing renewed.
- New message or enquiry notification.

### Technical Foundation

The website will be built with a scalable foundation suitable for a marketplace with a large number of listings over time.

Planned launch stack:

- Next.js for the website and application structure.
- Vercel for hosting and deployments.
- Supabase Postgres as the main database.
- Cloudflare R2 for listing images and file storage.
- Resend for transactional emails.
- Scheduled jobs for expiry reminders.
- Basic monitoring and error tracking.
- Database-backed search and filters for launch.

## Not Included In Phase 1

The following items are outside the Phase 1 scope:

- Auctions.
- Bidding system.
- Payment collection.
- Escrow.
- Seller payouts.
- Refunds, disputes, or payment reconciliation.
- Item inspection or condition verification.
- Brokerage, negotiation, or mediation by 321Sold.
- Delivery, shipping, or logistics management.
- Seller KYC or identity verification beyond basic account information.
- Advanced fraud/risk monitoring.
- Paid or promoted listings.
- Advanced analytics dashboards.
- Native iOS or Android apps.
- Dedicated advanced search engine such as Algolia or Typesense.
- Complex background workflow platform such as Trigger.dev or Inngest.
- High-volume Amazon SES email migration.
- Multi-region enterprise hosting setup.
- Ongoing monthly maintenance after launch, unless agreed separately.

## Assumptions

- The client will provide the final brand name, logo, domain, legal copy, and sender email/domain access.
- Third-party tools and subscriptions will be billed separately from development cost.
- Initial sample listing data is included only for setup and testing. Large-scale content entry or migration is not included unless agreed separately.
- Any major feature change after approval may require a revised quote or separate phase.

## Recommended Future Phases

After Phase 1 launch, future work can include:

- Advanced search and ranking.
- Seller verification.
- Paid/promoted listings.
- Advanced analytics.
- Auction system.
- Payment integration.
- Fraud/risk controls.
- Native mobile apps if required.
