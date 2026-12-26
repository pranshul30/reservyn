"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { DEMO_CATEGORIES } from "@/lib/auction/demo-data";

export default function SellPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl">
        List an Item for Auction
      </h1>
      <p className="mt-1.5 text-sm text-stone-600">
        Create a timed auction lot. This vertical slice form validates fields locally and previews
        the listing submission flow.
      </p>

      {submitted ? (
        <div
          role="status"
          className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950"
        >
          <div className="flex items-center gap-2 text-base font-semibold">
            <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            Draft Lot Prepared (Demo)
          </div>
          <p className="mt-2 text-sm text-emerald-900">
            In Phase 2, submitting this form will persist the lot to PostgreSQL via Prisma and queue
            it for moderation review.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 rounded-lg bg-stone-900 px-4 py-2 text-xs font-medium text-white hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
          >
            Create Another Draft
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-xl border border-stone-200 bg-white p-6 sm:p-8"
        >
          <div>
            <label htmlFor="lot-title" className="block text-xs font-medium text-stone-700">
              Lot Title
            </label>
            <input
              id="lot-title"
              name="title"
              type="text"
              required
              placeholder="e.g. Seiko Prospex Alpinist SPB121J1 Automatic"
              className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-2 focus:outline-amber-700"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="lot-category" className="block text-xs font-medium text-stone-700">
                Category
              </label>
              <select
                id="lot-category"
                name="category"
                className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-2 focus:outline-amber-700"
              >
                {DEMO_CATEGORIES.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="lot-city" className="block text-xs font-medium text-stone-700">
                City
              </label>
              <input
                id="lot-city"
                name="city"
                type="text"
                required
                placeholder="e.g. Bengaluru"
                className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-2 focus:outline-amber-700"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="lot-start" className="block text-xs font-medium text-stone-700">
                Starting Price (INR)
              </label>
              <input
                id="lot-start"
                name="startingPrice"
                type="number"
                min={100}
                step={100}
                required
                placeholder="10000"
                className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-2 focus:outline-amber-700"
              />
            </div>

            <div>
              <label htmlFor="lot-reserve" className="block text-xs font-medium text-stone-700">
                Reserve Price (Optional)
              </label>
              <input
                id="lot-reserve"
                name="reservePrice"
                type="number"
                min={0}
                step={100}
                placeholder="15000"
                className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-2 focus:outline-amber-700"
              />
            </div>

            <div>
              <label htmlFor="lot-duration" className="block text-xs font-medium text-stone-700">
                Duration
              </label>
              <select
                id="lot-duration"
                name="durationHours"
                defaultValue="72"
                className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-2 focus:outline-amber-700"
              >
                <option value="24">24 Hours</option>
                <option value="48">48 Hours</option>
                <option value="72">3 Days</option>
                <option value="168">7 Days</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="lot-description" className="block text-xs font-medium text-stone-700">
              Condition &amp; Description
            </label>
            <textarea
              id="lot-description"
              name="description"
              rows={4}
              required
              placeholder="Include provenance, box/papers, flaws, and shipping notes."
              className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-2 focus:outline-amber-700"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="submit"
              className="rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
            >
              Preview Draft Lot
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
