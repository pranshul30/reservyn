# GitHub Repository Setup Checklist

Use this checklist to configure the `yashmehla/reservyn` GitHub repository before submitting to Winter of Code.

## Repository Metadata

- **Repository Name**: `reservyn`
- **Description**: `Open source consumer auction portal for India. Timed and live auctions with proxy bidding, anti-sniping, buyer protection, and sold-price history.`
- **Topics**:
  - `auction`
  - `marketplace`
  - `india`
  - `open-source`
  - `nextjs`
  - `typescript`
  - `postgresql`
  - `realtime`
  - `ecommerce`
  - `winter-of-code`

## Labels

Create these labels in `Issues -> Labels`:

- `good first issue`
- `help wanted`
- `auction-engine`
- `live-rooms`
- `payments`
- `shipping`
- `trust-and-safety`
- `design`
- `documentation`
- `i18n`
- `accessibility`
- `testing`
- `bug`
- `feature`

## Milestones

Create these milestones in `Issues -> Milestones`:

1. `MVP timed auctions`
2. `Trust and safety`
3. `Payments and shipping`
4. `Live auction rooms`
5. `Winter of Code launch`

## 20 Starter Issues Across Tracks

### Track 1: Auction Engine & Testing

1. `[Good First Issue]: Add unit tests for proxy bid edge cases with zero starting price` (`good first issue`, `auction-engine`, `testing`)
2. `[Feature]: Add configurable anti-sniping window per category` (`auction-engine`, `feature`)
3. `[Feature]: Add lot scheduling validator (startsAt < endsAt, minimum duration)` (`good first issue`, `auction-engine`)

### Track 2: Database & Analytics

4. `[Feature]: Implement POST /api/auctions/[slug]/bids with Prisma transaction` (`feature`, `auction-engine`)
5. `[Feature]: Add sold-price history query helper by category` (`good first issue`, `feature`)
6. `[Feature]: Expand prisma/seed.ts with completed orders and sample ratings` (`good first issue`, `testing`)

### Track 3: Frontend Marketplace UI & Accessibility

7. `[Design]: Add live client-side countdown timer component with ARIA live region` (`design`, `accessibility`)
8. `[Feature]: Add search and price-range filter on /auctions` (`good first issue`, `feature`, `design`)
9. `[Accessibility]: Audit keyboard focus order and color contrast across all pages` (`good first issue`, `accessibility`)
10. `[Design]: Add responsive lot image carousel placeholder with keyboard controls` (`design`, `accessibility`)

### Track 4: Realtime & Live Rooms

11. `[Feature]: Add Server-Sent Events (SSE) endpoint backed by InMemoryAuctionBus` (`live-rooms`, `feature`)
12. `[Feature]: Implement Redis Pub/Sub adapter for AuctionRealtimeBus` (`live-rooms`, `feature`)

### Track 5: Payments & Escrow

13. `[Feature]: Design UPI / Razorpay escrow state machine in src/lib/payments` (`payments`, `feature`)
14. `[Testing]: Add unit tests for escrow hold, release, and refund transitions` (`good first issue`, `payments`, `testing`)

### Track 6: Shipping & Logistics

15. `[Feature]: Add Indian pincode serviceability validator helper` (`good first issue`, `shipping`)
16. `[Feature]: Normalize Shiprocket / Delhivery tracking stages to ShipmentStage` (`shipping`, `feature`)

### Track 7: Trust, Safety & Moderation

17. `[Feature]: Wire Report Lot modal on /auctions/[slug]` (`trust-and-safety`, `feature`)
18. `[Feature]: Build dispute state transition helper with AuditLog entries` (`trust-and-safety`, `testing`)

### Track 8: Documentation & i18n

19. `[Docs]: Add Hindi translation glossary for auction terms (bid, reserve, proxy)` (`good first issue`, `documentation`, `i18n`)
20. `[Docs]: Add local PostgreSQL troubleshooting guide for Windows and macOS` (`good first issue`, `documentation`)
