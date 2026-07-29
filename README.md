# Collector's Hub

A responsive marketplace, community feed, and personal collection tracker for collectors — built with React, TypeScript, and Tailwind CSS.

## Setup instructions

Requires Node.js 18+.

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`. No backend or environment variables are required — all data is mock data served from an in-memory async layer that simulates network latency (see "Assumptions" below).

To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    layout/       Header, page shell
    common/        SearchBar, FilterChips, SortSelect, EmptyState, ErrorState,
                    Loader (skeletons), ToastStack, SafeImage
    marketplace/    ProductCard, ProductDetailModal
    community/      PostCard, PostDetailModal
    collection/     CollectionItemCard, MoveItemModal
  context/         AppContext — collections, likes/saves, toasts, mock data fetching
  data/            Mock products and posts
  hooks/           useLocalStorage, useDebounce
  pages/           Marketplace, Community, MyCollection
  types.ts         Shared TypeScript types
  utils/format.ts  Price/date formatting, "new listing" and estimated-value helpers
```

## Assumptions made

- **No authentication.** As specified, there's a single implicit "current user" — all wishlist/owned/selling/liked/saved state is stored locally rather than tied to an account.
- **Mock data over a JSON server.** Product and post data live in `src/data/` and are served through a small `simulateFetch` wrapper in `AppContext` so the UI can genuinely exercise loading and error states, rather than a real backend. Swapping this for real `fetch`/Axios calls to an API is a matter of replacing `simulateFetch(...)` with an actual request inside `loadProducts` / `loadPosts`.
- **"Estimated value" for collection items** is derived deterministically from a listing's marketplace price (with a small, stable variance) at the moment it's added, standing in for a real valuation service.
- **Images** are placeholder photography from `picsum.photos` (and `pravatar.cc` for avatars), seeded per item so they stay consistent across reloads. `SafeImage` falls back to a neutral placeholder if any image fails to load.
- **Filters persist via the URL** (`?q=&category=&condition=&sort=&tab=`) rather than global state, so browser back/forward and page refreshes preserve the current view, and filtered views are shareable links.
- **Duplicate prevention** is scoped per-collection: the same item can exist in Wishlist and Owned simultaneously (a real-world case — you can want more than one), but not be added twice to the same list.

## Libraries used

- **React 18 + TypeScript** — application framework
- **React Router 6** — routing between Marketplace / Community / My Collection, plus URL-based filter state
- **Tailwind CSS** — styling, using a small custom design-token layer (`tailwind.config.js`) for the catalog/auction-house visual language
- **Vite** — dev server and build tooling
- No external state management library — collections/likes/saves live in a single `AppContext` (React Context + hooks), which was sufficient for this scope and keeps the data flow easy to trace.

## Additional features implemented

Beyond the core requirements:

- **Persistent state** via `localStorage` — collections, likes, and saves survive a page refresh.
- **Toast notifications** for every add/remove/move/save action, including a distinct message when an action is a no-op (e.g. "Already in your wishlist").
- **Skeleton loaders** for both the Marketplace and Community grids while data "loads."
- **Simulated error states** with a retry action (`reloadProducts` / `reloadPosts`), demonstrating the app's error handling without requiring a flaky network.
- **Debounced search** (250ms) on all three search inputs.
- **"New" badge** on listings from the last 5 days.
- **Auction-style "Lot" numbering** on marketplace cards, reflecting current sort/filter order.
- **Move-between-collections modal**, distinct from remove, satisfying "move item between collections" as its own guided action rather than overloading remove/re-add.
- **Fully responsive** 1 / 2 / 3 / 4-column grids and a collapsible mobile nav, with no horizontal scrolling at any breakpoint.
- **Graceful image fallback** (`SafeImage`) for missing or broken images.
- **Keyboard support** — Escape closes modals; all interactive controls are reachable and labelled for screen readers.

## Known simplifications

- The simulated network layer always resolves successfully; the `ErrorState` UI is fully wired but exercised via `failRate` in `AppContext.tsx` (set `failRate` above `0` on `simulateFetch` calls to see it in action) since a real backend isn't part of this scope.
- No pagination/infinite scroll — the mock catalogs are small enough to render in full, though the grid layout would support adding either later.
