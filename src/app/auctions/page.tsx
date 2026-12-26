import Link from "next/link";
import { AuctionCard } from "@/components/AuctionCard";
import { DEMO_AUCTIONS, DEMO_CATEGORIES } from "@/lib/auction/demo-data";

interface AuctionsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function AuctionsPage({ searchParams }: AuctionsPageProps) {
  const { category } = await searchParams;
  const activeCategory = category ?? "all";

  const filteredLots =
    activeCategory === "all"
      ? DEMO_AUCTIONS
      : DEMO_AUCTIONS.filter((lot) => lot.categorySlug === activeCategory);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl">
            Active Auctions
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Showing {filteredLots.length} demo lots across India in INR.
          </p>
        </div>
        <Link
          href="/sell"
          className="inline-flex w-fit items-center rounded-lg bg-stone-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          List Your Item
        </Link>
      </div>

      {/* Category Filter Pills */}
      <div
        role="navigation"
        aria-label="Filter auctions by category"
        className="mt-6 flex flex-wrap gap-2"
      >
        <Link
          href="/auctions"
          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
            activeCategory === "all"
              ? "bg-stone-900 text-white"
              : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
          }`}
        >
          All Categories
        </Link>
        {DEMO_CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/auctions?category=${cat.slug}`}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              activeCategory === cat.slug
                ? "bg-stone-900 text-white"
                : "border border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {filteredLots.length === 0 ? (
        <div className="mt-10 rounded-xl border border-stone-200 bg-white p-10 text-center">
          <p className="text-sm font-medium text-stone-900">No active lots in this category yet.</p>
          <Link href="/auctions" className="mt-3 inline-block text-xs font-medium text-amber-800">
            Reset filter
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLots.map((auction) => (
            <AuctionCard key={auction.id} auction={auction} />
          ))}
        </div>
      )}
    </div>
  );
}
