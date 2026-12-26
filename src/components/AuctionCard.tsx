import Link from "next/link";
import { Clock, MapPin, ShieldCheck } from "lucide-react";
import { DemoAuction } from "@/lib/auction/demo-data";
import { formatINR } from "@/lib/auction/engine";

interface AuctionCardProps {
  auction: DemoAuction;
}

export function AuctionCard({ auction }: AuctionCardProps) {
  const reserveMet = auction.reservePrice === null || auction.currentPrice >= auction.reservePrice;

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 transition hover:border-stone-400 hover:shadow-sm">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-medium text-stone-700">
            {auction.category}
          </span>
          <span
            className="inline-flex items-center gap-1 font-medium text-amber-800"
            aria-label={`Ends in ${auction.endsInHours} hours`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {auction.endsInHours}h left
          </span>
        </div>

        <h3 className="mt-3 text-base font-semibold leading-snug text-stone-900 group-hover:text-amber-900">
          <Link
            href={`/auctions/${auction.slug}`}
            className="rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
          >
            {auction.title}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-600">
          {auction.description}
        </p>
      </div>

      <div className="mt-5 border-t border-stone-100 pt-4">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-stone-500">Current Bid</p>
            <p className="text-lg font-semibold text-stone-950">
              {formatINR(auction.currentPrice)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-stone-600">{auction.bidCount} bids</p>
            <p
              className={`text-[11px] font-medium ${
                reserveMet ? "text-emerald-800" : "text-amber-800"
              }`}
            >
              {auction.reservePrice === null
                ? "No reserve"
                : reserveMet
                  ? "Reserve met"
                  : "Reserve not met"}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-stone-500">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {auction.city}
          </span>
          {auction.sellerVerified && (
            <span className="inline-flex items-center gap-1 text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Verified Seller
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
