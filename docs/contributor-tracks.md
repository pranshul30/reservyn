# Contributor Tracks (100+ Contributors)

Reservyn is organized into 8 parallel tracks so Winter of Code contributors can work independently with minimal merge conflicts.

| Track                       | Area                                        | Primary Paths                 | Starter Focus                                          |
| --------------------------- | ------------------------------------------- | ----------------------------- | ------------------------------------------------------ |
| 1. Auction Engine           | Bidding math, proxy logic, closing rules    | `src/lib/auction/`, `tests/`  | Edge-case unit tests, increment tables, lot scheduling |
| 2. Database & Analytics     | Schema, migrations, seed data, sold history | `prisma/`, `src/lib/db/`      | Query helpers, sold-price aggregations, seed expansion |
| 3. Frontend & Accessibility | Pages, components, mobile UX, a11y          | `src/app/`, `src/components/` | Filters, responsive cards, keyboard navigation, ARIA   |
| 4. Realtime & Live Rooms    | WebSocket & Redis pub/sub                   | `src/lib/auction/realtime.ts` | Event types, local EventEmitter bus, Redis adapter     |
| 5. Payments & Escrow        | Indian payment gateway adapters             | `src/lib/payments/`           | Adapter interfaces, mock UPI/escrow state machine      |
| 6. Shipping & Logistics     | Courier tracking & delivery states          | `src/lib/shipping/`           | Tracking status normalizer, pincode serviceability     |
| 7. Trust & Safety           | Moderation, reports, disputes, audit logs   | `src/app/admin/`, `prisma/`   | Report queue UI, dispute state transitions             |
| 8. Docs, i18n & Design      | Guides, translations, UI polish             | `docs/`, `README.md`          | Hindi/regional copy, contributor guides, diagrams      |

## How to Claim Work

1. Pick an issue matching your track.
2. Comment on the issue with your proposed plan.
3. Keep PRs scoped to one track and under ~300 lines where possible.
