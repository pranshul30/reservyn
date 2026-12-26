"use client";

import { useState } from "react";
import { ShieldCheck, Sparkles } from "lucide-react";
import { applyProxyBid, formatINR, getBidIncrement, validateBid } from "@/lib/auction/engine";
import { DemoBid } from "@/lib/auction/demo-data";

interface BidPanelProps {
  initialCurrentPrice: number;
  initialMaxBid: number;
  reservePrice: number | null;
  initialBidCount: number;
  initialBids: DemoBid[];
}

export function BidPanel({
  initialCurrentPrice,
  initialMaxBid,
  reservePrice,
  initialBidCount,
  initialBids,
}: BidPanelProps) {
  const [currentPrice, setCurrentPrice] = useState(initialCurrentPrice);
  const [currentMaxBid, setCurrentMaxBid] = useState(initialMaxBid);
  const [bidCount, setBidCount] = useState(initialBidCount);
  const [bids, setBids] = useState<DemoBid[]>(initialBids);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const nextMinBid = currentPrice + getBidIncrement(currentPrice);
  const [bidInput, setBidInput] = useState(String(nextMinBid));

  const reserveMet = reservePrice === null || currentPrice >= reservePrice;

  function handlePlaceBid(e: React.FormEvent) {
    e.preventDefault();
    const parsed = Number(bidInput);
    const validation = validateBid(currentPrice, parsed, reservePrice);

    if (!validation.valid) {
      setFeedback({
        type: "error",
        text: validation.reason ?? "Please enter a valid whole-rupee bid.",
      });
      return;
    }

    const proxy = applyProxyBid(currentPrice, currentMaxBid, parsed);
    setCurrentPrice(proxy.newCurrentPrice);
    setCurrentMaxBid(proxy.newMaxBid);
    setBidCount((c) => c + 1);

    const newEntry: DemoBid = {
      id: `local-${Date.now()}`,
      bidderName: proxy.leader === "new" ? "You (Demo)" : "Existing Proxy Leader",
      amount: proxy.newCurrentPrice,
      createdAt: "Just now",
      isProxyAutoBid: proxy.leader === "existing",
    };

    setBids((prev) => [newEntry, ...prev]);

    const updatedNextMin = proxy.newCurrentPrice + getBidIncrement(proxy.newCurrentPrice);
    setBidInput(String(updatedNextMin));

    setFeedback({
      type: "success",
      text:
        proxy.leader === "new"
          ? `You lead at ${formatINR(proxy.newCurrentPrice)} (proxy max ${formatINR(proxy.newMaxBid)}).`
          : `Outbid by an existing proxy bid. Current price is now ${formatINR(proxy.newCurrentPrice)}.`,
    });
  }

  return (
    <div className="space-y-6">
      <section
        aria-label="Place a bid"
        className="rounded-xl border border-stone-200 bg-white p-6 shadow-xs"
      >
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
              Current Bid
            </p>
            <p className="mt-1 text-3xl font-semibold tracking-tight text-stone-950">
              {formatINR(currentPrice)}
            </p>
          </div>
          <div className="text-right">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                reserveMet ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {reservePrice === null
                ? "No Reserve"
                : reserveMet
                  ? "Reserve Met"
                  : "Reserve Not Met"}
            </span>
            <p className="mt-1 text-xs text-stone-500">{bidCount} total bids</p>
          </div>
        </div>

        <form onSubmit={handlePlaceBid} className="mt-5 space-y-3">
          <div>
            <label htmlFor="proxy-bid-amount" className="block text-xs font-medium text-stone-700">
              Your Maximum Proxy Bid (INR)
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                id="proxy-bid-amount"
                type="number"
                min={nextMinBid}
                step={100}
                value={bidInput}
                onChange={(e) => setBidInput(e.target.value)}
                className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm font-medium text-stone-900 focus:border-amber-700 focus:outline-2 focus:outline-amber-700"
                required
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
              >
                Place Bid
              </button>
            </div>
            <p className="mt-1.5 text-xs text-stone-500">
              Minimum next bid: {formatINR(nextMinBid)} (increment{" "}
              {formatINR(getBidIncrement(currentPrice))}). Anti-sniping extends closing by 2 mins.
            </p>
          </div>

          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                feedback.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-red-200 bg-red-50 text-red-900"
              }`}
            >
              {feedback.text}
            </div>
          )}
        </form>

        <div className="mt-4 flex items-center gap-2 rounded-lg bg-stone-50 px-3 py-2 text-xs text-stone-600">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
          <span>
            Interactive local demo: powered by Reservyn&apos;s tested proxy bidding engine.
          </span>
        </div>
      </section>

      <section aria-label="Bid history" className="rounded-xl border border-stone-200 bg-white p-6">
        <h2 className="text-sm font-semibold text-stone-900">Recent Bid History</h2>
        <ul className="mt-4 divide-y divide-stone-100">
          {bids.map((bid) => (
            <li key={bid.id} className="flex items-center justify-between py-2.5 text-sm">
              <div>
                <p className="font-medium text-stone-900">{bid.bidderName}</p>
                <p className="text-xs text-stone-500">
                  {bid.createdAt}
                  {bid.isProxyAutoBid ? " - Proxy auto-bid" : ""}
                </p>
              </div>
              <span className="font-semibold text-stone-900">{formatINR(bid.amount)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
