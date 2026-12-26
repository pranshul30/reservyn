import { AlertTriangle, FileText, ShieldCheck } from "lucide-react";

const SAMPLE_REPORTS = [
  {
    id: "rep-101",
    lot: "1999 Pokemon Base Set Charizard Holo #4 - PSA 7",
    reason: "Requesting close-up slab serial verification",
    status: "OPEN",
  },
  {
    id: "rep-102",
    lot: "Open-Box Logitech MX Master 3S Lot (5 Units)",
    reason: "Confirm GST invoice availability for surplus lot",
    status: "REVIEWED",
  },
];

export default function AdminModerationPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex items-center gap-2.5">
        <ShieldCheck className="h-5 w-5 text-emerald-800" aria-hidden="true" />
        <h1 className="text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl">
          Moderation &amp; Trust Queue (Placeholder)
        </h1>
      </div>
      <p className="mt-1.5 text-sm text-stone-600">
        Foundation view for lot reports, dispute resolution, and audit logs. Role-gated admin
        actions will connect to PostgreSQL in Phase 2/3.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <p className="text-xs uppercase tracking-wider text-stone-500">Open Lot Reports</p>
          <p className="mt-2 text-2xl font-semibold text-stone-950">1</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <p className="text-xs uppercase tracking-wider text-stone-500">Active Disputes</p>
          <p className="mt-2 text-2xl font-semibold text-stone-950">0</p>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-5">
          <p className="text-xs uppercase tracking-wider text-stone-500">Audit Events (Demo)</p>
          <p className="mt-2 text-2xl font-semibold text-stone-950">12</p>
        </div>
      </div>

      <section
        aria-label="Reported lots queue"
        className="mt-8 rounded-xl border border-stone-200 bg-white p-6"
      >
        <h2 className="flex items-center gap-2 text-sm font-semibold text-stone-900">
          <AlertTriangle className="h-4 w-4 text-amber-700" aria-hidden="true" />
          Reported Lots Queue
        </h2>
        <div className="mt-4 divide-y divide-stone-100">
          {SAMPLE_REPORTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-sm font-medium text-stone-900">{item.lot}</p>
                <p className="text-xs text-stone-600">{item.reason}</p>
              </div>
              <span className="w-fit rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-label="Audit log summary"
        className="mt-6 rounded-xl border border-stone-200 bg-white p-6"
      >
        <h2 className="flex items-center gap-2 text-sm font-semibold text-stone-900">
          <FileText className="h-4 w-4 text-stone-700" aria-hidden="true" />
          Audit Log Schema Ready
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-stone-600">
          All critical actions (bid placement, anti-sniping extensions, auction closing, and dispute
          state changes) map to the <code>AuditLog</code> model in <code>prisma/schema.prisma</code>
          .
        </p>
      </section>
    </div>
  );
}
