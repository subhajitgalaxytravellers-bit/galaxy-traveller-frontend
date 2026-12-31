"use client";
import { Check, X } from "lucide-react";

function Column({ tone, title, items, testid }) {
  const ok = tone === "ok";
  return (
    <div className="min-w-0">
      <div
        className={`flex items-center justify-between gap-3 px-5 py-3.5 ${
          ok ? "bg-emerald-50/70" : "bg-rose-50/70"
        }`}>
        <h3 className="flex items-center gap-2.5 font-sans text-[15px] font-medium text-foreground">
          <span
            className={`grid h-6 w-6 place-items-center rounded-full text-white ${
              ok ? "bg-emerald-600" : "bg-rose-500"
            }`}>
            {ok ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <X className="h-3.5 w-3.5" strokeWidth={3} />}
          </span>
          {title}
        </h3>
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
            ok ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-700"
          }`}>
          {items.length} {items.length === 1 ? "item" : "items"}
        </span>
      </div>
      {items.length > 0 ? (
        <ul className="divide-y divide-border/60 px-5">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-3 py-3" data-testid={`${testid}-${index}`}>
              {ok ? (
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" strokeWidth={2.5} />
              ) : (
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" strokeWidth={2.5} />
              )}
              <span className="text-sm leading-relaxed text-foreground/80">{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-5 py-4 text-sm text-muted-foreground">Nothing listed.</p>
      )}
    </div>
  );
}

export default function TourInclusions({ included = [], excluded = [] }) {
  return (
    <div>
      <h2 className="mb-5 font-heading text-2xl font-semibold tracking-tight">Inclusions &amp; Exclusions</h2>
      <div className="grid overflow-hidden rounded-2xl border border-border bg-card shadow-xs md:grid-cols-2 md:divide-x divide-border max-md:divide-y">
        <Column tone="ok" title="What's included" items={included} testid="included" />
        <Column tone="no" title="Not included" items={excluded} testid="excluded" />
      </div>
    </div>
  );
}
