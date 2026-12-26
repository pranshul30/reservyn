import Link from "next/link";
import { Gavel, Heart, PlusCircle, ShieldCheck } from "lucide-react";

const NAV_LINKS = [
  { href: "/auctions", label: "Auctions" },
  { href: "/sell", label: "Sell an Item" },
  { href: "/watchlist", label: "Watchlist" },
  { href: "/admin", label: "Moderation" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#faf9f6]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-900 text-amber-400">
            <Gavel className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-base font-semibold tracking-tight text-stone-900">Reservyn</span>
            <span className="hidden text-[11px] text-stone-500 sm:block">
              Consumer Auctions for India
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-1 py-1 text-sm font-medium text-stone-700 transition-colors hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/watchlist"
            aria-label="Open Watchlist"
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 transition hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 sm:text-sm"
          >
            <Heart className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
            <span className="hidden sm:inline">Watchlist</span>
          </Link>
          <Link
            href="/sell"
            className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 sm:text-sm"
          >
            <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>List Lot</span>
          </Link>
        </div>
      </div>

      {/* Mobile secondary nav */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center justify-around border-t border-stone-200 bg-white px-2 py-2 text-xs font-medium text-stone-700 md:hidden"
      >
        <Link href="/auctions" className="px-2 py-1 hover:text-stone-950">
          Auctions
        </Link>
        <Link href="/sell" className="px-2 py-1 hover:text-stone-950">
          Sell
        </Link>
        <Link href="/watchlist" className="px-2 py-1 hover:text-stone-950">
          Watchlist
        </Link>
        <Link
          href="/admin"
          className="inline-flex items-center gap-1 px-2 py-1 hover:text-stone-950"
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Admin</span>
        </Link>
      </nav>
    </header>
  );
}
