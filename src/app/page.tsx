import Link from "next/link";
import { ArrowRight, Clock, Gavel, Lock, ShieldCheck, Truck } from "lucide-react";
import { AuctionCard } from "@/components/AuctionCard";
import { DEMO_AUCTIONS, DEMO_CATEGORIES } from "@/lib/auction/demo-data";

export default function HomePage() {
  const endingSoon = [...DEMO_AUCTIONS].sort((a, b) => a.endsInHours - b.endsInHours).slice(0, 4);

  return (
    <div className="pb-16">
      {/* Hero */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" aria-hidden="true" />
              Open Source Consumer Auctions for India
            </p>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-stone-950 sm:text-5xl sm:leading-[1.1]">
              Where valuable things find their next owner.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Discover real market prices on pre-owned, collectible, and surplus items through
              transparent bidding, proxy protection, and anti-sniping rules.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/auctions"
                className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
              >
                Explore Live Lots
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/sell"
                className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-900 transition hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
              >
                List an Item
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ending Soon */}
      <section
        aria-labelledby="ending-soon-heading"
        className="mx-auto max-w-6xl px-4 pt-12 sm:px-6"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2
              id="ending-soon-heading"
              className="text-xl font-semibold text-stone-950 sm:text-2xl"
            >
              Ending Soon
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Active timed lots closing in the next few hours.
            </p>
          </div>
          <Link
            href="/auctions"
            className="text-sm font-medium text-amber-800 hover:text-amber-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
          >
            View all lots
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {endingSoon.map((auction) => (
            <AuctionCard key={auction.id} auction={auction} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section
        aria-labelledby="categories-heading"
        className="mx-auto max-w-6xl px-4 pt-14 sm:px-6"
      >
        <h2 id="categories-heading" className="text-xl font-semibold text-stone-950 sm:text-2xl">
          Browse by Category
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Curated consumer categories built for Indian collectors and everyday buyers.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {DEMO_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/auctions?category=${cat.slug}`}
              className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 transition hover:border-stone-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
            >
              <span className="text-sm font-semibold text-stone-900">{cat.name}</span>
              <span className="mt-2 text-xs text-stone-500">{cat.count} demo lots</span>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="mx-auto max-w-6xl px-4 pt-14 sm:px-6"
      >
        <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10">
          <h2
            id="how-it-works-heading"
            className="text-xl font-semibold text-stone-950 sm:text-2xl"
          >
            How Reservyn Works
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-100 text-stone-900">
                <Gavel className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-semibold text-stone-900">1. Transparent Proxy Bidding</h3>
              <p className="text-xs leading-relaxed text-stone-600">
                Enter your maximum willingness to pay. Reservyn automatically bids only one
                increment above the second-highest bidder.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-100 text-stone-900">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-semibold text-stone-900">2. Anti-Sniping Protection</h3>
              <p className="text-xs leading-relaxed text-stone-600">
                Any valid bid in the final 2 minutes extends the closing timer by 2 minutes so
                genuine buyers are never edged out by last-second bots.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-100 text-stone-900">
                <Truck className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-semibold text-stone-900">
                3. Fulfillment &amp; Accountability
              </h3>
              <p className="text-xs leading-relaxed text-stone-600">
                Integration-ready payment holding and courier tracking modules ensure orders move
                safely from hammer price to doorstep delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust and Safety */}
      <section aria-labelledby="trust-heading" className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-stone-200 bg-stone-900 p-6 text-stone-100 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-400">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Trust and Safety by Design
            </div>
            <h2 id="trust-heading" className="mt-2 text-xl font-semibold text-white sm:text-2xl">
              Built for fair price discovery and zero guesswork
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-300">
              Every lot records reserve status, immutable bid audit logs, seller verification flags,
              and dispute workflows. Payment and shipping adapters are cleanly isolated for Phase 2
              gateway integration.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2 rounded-lg border border-stone-700 bg-stone-800 px-4 py-3 text-xs text-stone-200">
            <Lock className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>AGPL-3.0 Open Source</span>
          </div>
        </div>
      </section>
    </div>
  );
}
