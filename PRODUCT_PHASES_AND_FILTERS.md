# Product Phases and Filter System

This document is required project context. Read it before changing marketplace filters, listing fields, seller flows, admin features, auctions, payments, or backend contracts.

## Product Positioning

321Sold is a premium, minimalist marketplace for cars, car parts, watches, and automotive lifestyle items.

The product must be browse-first and built to scale for high traffic and a large number of listings. The user experience should feel premium and focused, not dense or cluttered.

## Phase 1: Marketplace Discovery Only

Phase 1 is solely a buyer-seller discovery marketplace.

Buyers use the website to:

- Browse listings.
- Search and filter inventory.
- View listing details.
- Contact sellers.
- Save listings.

Sellers use the website to:

- Create listings.
- Manage listing status.
- Receive buyer enquiries.
- Let listings expire or renew them.

The website owner does not participate in the transaction. In Phase 1, the platform does not inspect items, broker sales, handle escrow, collect payment, arrange delivery, verify condition, or mediate buying and selling.

Concierge is support only. It should not imply inspection, brokering, escrow, valuation guarantees, or transaction responsibility.

## Phase 1 Admin Responsibilities

The admin dashboard should support marketplace operations without becoming part of the transaction.

Admin capabilities:

- View listings.
- Remove listings.
- Review listing status.
- See listing expiry dates.
- See seller/contact metadata needed for moderation.
- Trigger or monitor automated listing lifecycle emails.

Automated listing jobs:

- Send reminder emails before a listing expires.
- Send status emails when a listing is active, expiring soon, expired, removed, or renewed.
- Avoid implying that the platform has verified or inspected the listing.

## Phase 2: Auctions and Payments

Phase 2 introduces auctions.

Auction support brings additional requirements:

- Auction listing type.
- Bid ledger.
- Server-authoritative auction clock.
- Bid increments.
- Reserve and winning-bid logic.
- Anti-sniping extension rules.
- Real-time bid updates.
- Auction closing jobs.
- Buyer/seller notifications.
- Payment integration.

Payments should be added with auctions, not before they are needed for the marketplace model.

Payment integration must be backend-owned and event-driven. The frontend must never be treated as the source of truth for successful payment, bid validity, auction state, payout state, refund state, or dispute state.

## Filter System Principles

Use a premium, browse-first filter system with a short, consistent desktop row and deeper category-specific controls behind `More filters`.

The visible row should generally have no more than 4-5 controls plus `More filters`.

Mobile should show:

- Search.
- Filter.
- Sort.

All detailed filters should live inside the mobile filter panel.

Auction filters should not be visible in Phase 1. The data model may reserve `listingType`, but the UI should not promote auctions until Phase 2.

## Visible Desktop Filter Navigation

The visible desktop filter navigation is consistent across inventory views:

- Year
- Make
- Model
- Price
- More filters

Desktop search remains in the top navigation. Sort is available inside `More filters`. Mobile remains `Search`, `Filter`, `Sort`.

## More Filters by Category

### All Inventory and Cars

- Mileage km
- Transmission
- Body style
- Fuel type
- Seller type

Do not include inspection filters in Phase 1 because 321Sold does not inspect listings.

### Parts

- Fits Vehicle
- Part Category
- Brand
- Condition
- OEM/Aftermarket
- Material
- Position/side
- Warranty
- Location
- Shipping or pickup

Vehicle fitment is a primary parts filter because buyers need compatibility quickly.

### Watches

- Reference
- Full set
- Box
- Papers
- Movement
- Case size
- Case material
- Bracelet material
- Dial color
- Location

### Cool Stuff

- Type
- Condition
- Brand/artist/publisher
- Era/year
- Material
- Limited edition
- Dimensions/size
- Provenance
- Location
- Shipping or pickup

## Mock Listing Field Readiness

Mock data and future backend contracts may include these fields:

```ts
type ListingType = "buy-now" | "auction";

type Listing = {
  listingType?: ListingType;
  bodyStyle?: string;
  fuelType?: string;
  sellerType?: "private" | "dealer";
  partCategory?: string;
  fitsVehicle?: string;
  oemType?: "oem" | "aftermarket";
  reference?: string;
  movement?: string;
  caseSize?: string;
  caseMaterial?: string;
  braceletMaterial?: string;
  dialColor?: string;
  box?: boolean;
  papers?: boolean;
};
```

Do not expose auction filters in Phase 1 even if `listingType` exists internally.

## Scaling Requirements

Build the marketplace assuming it may eventually have a large listing count and high traffic.

Filter implementation should be compatible with:

- URL query parameters.
- Cursor pagination.
- Indexed database filters.
- Search indexing later.
- Cached public listing/category pages.
- Uncached user-specific pages such as saved listings, messages, dashboard, and admin.

The frontend MVP can use mock data, but data shapes should map cleanly to future backend responses.

## Comparable Marketplace References

Filter patterns are informed by:

- [Bring a Trailer auctions](https://bringatrailer.com/auctions/)
- [Chrono24 watch search](https://www.chrono24.com/search/index.htm)
- [eBay Motors](https://www.ebay.com/b/Auto-Parts-and-Vehicles/6000/bn_1865334)
- [Sotheby's Motorsport](https://sothebysmotorsport.com/)
