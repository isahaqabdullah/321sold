# Backend API Contract Proposal

This document defines the proposed backend contract for the 321Sold frontend. Do not implement the backend until the frontend MVP is approved.

## Goals

- Replace local mock data with API-backed listings, users, messages, saved listings, and seller dashboard stats.
- Keep the frontend browse-first: homepage inventory, category nav, filter row, listing grid, listing detail, messages, saved listings, and seller dashboard.
- Use AED for money values and km for mileage values.

## Core Resources

### Listing

```ts
type Listing = {
  id: string;
  category: "cars" | "parts" | "watches" | "cool-stuff";
  title: string;
  subtitle?: string;
  price: number;
  currency: "AED";
  image: string;
  gallery: string[];
  year?: number;
  mileageKm?: number;
  transmission?: string;
  location?: string;
  condition?: string;
  brand?: string;
  fits?: string;
  warranty?: boolean;
  fullSet?: boolean;
  status: "active" | "pending_review" | "draft" | "sold";
  views: number;
  enquiries: number;
  saves: number;
  specs: { label: string; value: string }[];
  description: string;
  seller: SellerSummary;
  createdAt: string;
  updatedAt: string;
};
```

### User and Seller

```ts
type User = {
  id: string;
  name: string;
  email: string;
  location: string;
  avatar?: string;
  verified: boolean;
  role: "buyer" | "seller" | "admin";
};

type SellerSummary = {
  id: string;
  name: string;
  location: string;
  verified: boolean;
  rating: number;
  avatar?: string;
  joined: string;
  responseTime?: string;
};
```

### Message Conversation

```ts
type Conversation = {
  id: string;
  listingId: string;
  participant: SellerSummary | User;
  lastMessage: string;
  unreadCount: number;
  updatedAt: string;
};

type Message = {
  id: string;
  conversationId: string;
  senderId: string;
  body: string;
  attachments: string[];
  createdAt: string;
};
```

## Endpoints

### Browse and Listings

- `GET /api/listings`
  - Query: `category`, `q`, `minPrice`, `maxPrice`, `year`, `transmission`, `mileageMaxKm`, `location`, `condition`, `sort`, `page`, `limit`
  - Returns: `{ items: Listing[]; page: number; total: number; hasMore: boolean }`
- `GET /api/listings/:id`
  - Returns: `Listing`
- `GET /api/listings/:id/similar`
  - Returns: `{ items: Listing[] }`
- `POST /api/listings`
  - Auth required.
  - Creates a draft or pending-review listing.
- `PATCH /api/listings/:id`
  - Auth required, seller owner only.
- `POST /api/listings/:id/publish`
  - Auth required, seller owner only.

### Saved Listings

- `GET /api/me/saved-listings`
  - Auth required.
  - Returns: `{ items: Listing[] }`
- `POST /api/me/saved-listings/:listingId`
  - Auth required.
- `DELETE /api/me/saved-listings/:listingId`
  - Auth required.

### Messages

- `GET /api/me/conversations`
  - Auth required.
  - Returns: `{ items: Conversation[] }`
- `GET /api/me/conversations/:conversationId/messages`
  - Auth required.
  - Returns: `{ items: Message[] }`
- `POST /api/listings/:listingId/conversations`
  - Auth required.
  - Creates or returns a buyer-seller conversation for a listing.
- `POST /api/me/conversations/:conversationId/messages`
  - Auth required.
  - Body: `{ body: string; attachments?: string[] }`

### Seller Dashboard

- `GET /api/me/seller/stats`
  - Auth required.
  - Returns: `{ activeListings: number; views30d: number; enquiries: number; saves: number }`
- `GET /api/me/seller/listings`
  - Auth required.
  - Query: `status`, `page`, `limit`
  - Returns: `{ items: Listing[]; page: number; total: number; hasMore: boolean }`

### Concierge

- `POST /api/concierge/requests`
  - Body: `{ name: string; email: string; phone?: string; message: string }`
  - Returns: `{ id: string; status: "received" }`

## Frontend Migration Notes

- Replace exports in `src/app/data/listings.ts` with API client calls or query hooks.
- Keep `formatPrice` and `formatKm` as frontend formatting helpers.
- Preserve existing route names and page structure until a URL router migration is explicitly requested.
- Keep Concierge as support-only; do not model concierge as a buyer-seller message participant.
