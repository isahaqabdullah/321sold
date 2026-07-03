# Plan: Curated Marketplace ("Name.com")

## Context
The user attached `src/imports/pasted_text/marketplace-design-spec.md` and said "do". The spec describes a premium minimalist marketplace (cars, parts, watches, lifestyle) inspired by Apple / luxury auction houses. It calls out 14 pages, a shared global nav, category-aware filters, and mobile responsiveness. Goal: implement this as a multi-page React app routed inside `src/app/App.tsx`, using the existing shadcn/ui primitives already in `src/app/components/ui`.

## Approach

### Visual system
- Background: warm off-white (`#FAF9F6`), text deep black `#0A0A0A`, graphite `#3A3A3A`, soft grey dividers `#E8E6E1`.
- Font: SF Pro / system stack via `src/styles/fonts.css` (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", Helvetica Neue, sans-serif`).
- Tokens applied in `src/styles/theme.css` (only override colors + radii to rounded-2xl/rounded-xl, subtle shadows). Keep default type scale from theme; no Tailwind `text-*`/`font-*`/`leading-*` overrides per project rule.
- Imagery: Unsplash via the `make:unsplash` skill (cars, watches, parts, lifestyle). Render with `src/app/components/figma/ImageWithFallback.tsx`.

### Routing
Lightweight in-app router (no react-router needed) — `useState<Route>` in `App.tsx` plus a `NavigationContext` for `navigate(route, params)`. Routes: `home`, `category` (cars|parts|watches|cool-stuff), `listing`, `sell`, `auth`, `profile`, `saved`, `messages`, `dashboard`, `about`, `contact`. Mock auth state (`isLoggedIn`) toggled from nav.

### Component structure (`src/app/components/`)
Shared:
- `layout/TopNav.tsx` (logo, global search, Sell/Login or Sell/Messages/Avatar)
- `layout/CategoryNav.tsx` (Cars, Parts, Cool Stuff, Watches; horizontally scrollable on mobile)
- `layout/Footer.tsx`
- `layout/ConciergePill.tsx` (bottom-right)
- `listings/ListingCard.tsx` (variant prop: car|part|watch|cool) + `FilterBar.tsx` (pill dropdowns using shadcn `Select`/`Popover`)
- `listings/SpecGrid.tsx`, `listings/Gallery.tsx`, `listings/SellerCard.tsx`
- `common/EmptyState.tsx`, `common/StickyMobileCTA.tsx`

Pages (`src/app/pages/`): `Home.tsx`, `CategoryPage.tsx` (driven by category prop, switches filter set + card variant), `ListingDetail.tsx`, `Sell.tsx` (stepper using shadcn `Tabs`/custom stepper), `Auth.tsx` (login/signup/forgot states), `Profile.tsx`, `Saved.tsx`, `Messages.tsx` (two-column desktop, full-screen mobile), `Dashboard.tsx`, `About.tsx`, `Contact.tsx`.

### Mock data
`src/app/data/listings.ts` with arrays for cars (911, Supra MK4, G63, M3 Comp, Skyline GT-R, LC300), parts (Akrapovič, BBS, Brembo, carbon spoiler), watches (Submariner, Speedmaster, Black Bay, Santos), cool-stuff. Each has id, category, title, price, image URL, specs, seller. Re-used across home, category, listing detail, saved, dashboard.

### Reuse from existing UI kit
Use shadcn primitives in `src/app/components/ui/` for: `button`, `input`, `select`, `dialog`, `tabs`, `badge`, `avatar`, `separator`, `popover`, `sheet` (mobile filter drawer), `scroll-area`, `card`. Do not build custom versions.

### Responsiveness
- Tailwind breakpoints: mobile-first, `md:` for desktop.
- TopNav: search collapses to icon on `sm`, becomes inline on `md+`.
- Listing grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
- Listing detail: sticky bottom Enquire/Chat bar via `StickyMobileCTA`.
- Messages: conversation list only on mobile until one selected.

## Critical files
- Create: `src/app/pages/*.tsx`, `src/app/components/layout/*.tsx`, `src/app/components/listings/*.tsx`, `src/app/components/common/*.tsx`, `src/app/data/listings.ts`, `src/app/router.tsx` (route type + context).
- Modify: `src/app/App.tsx` (router + layout shell), `src/styles/theme.css` (palette + radii), `src/styles/fonts.css` (SF stack).
- Reuse: `src/app/components/ui/*`, `src/app/components/figma/ImageWithFallback.tsx`.

## Verification
- Dev server is already running; open the preview surface.
- Click through each route from TopNav and CategoryNav; confirm 14 pages render without console errors.
- Toggle mock login: confirm nav switches Login → Messages + Avatar, and Enquire on listing detail prompts login when logged out.
- Resize to mobile width: TopNav collapses, category nav scrolls horizontally, listing grid becomes 1-col, listing detail shows sticky bottom CTAs, messages opens full-screen on selection.
- Filter bar on each category renders the category-specific filter set.
