"use client";
import { useState } from "react";
import { CalendarDays } from "lucide-react";

const LIMIT = 420;

// Imported descriptions sometimes end in ",......." — show a clean ellipsis
const tidy = (s = "") =>
  String(s)
    .trim()
    .replace(/[\s,;:]*\.{3,}\s*$/, "…");

function TourOverview({ description = "", tagMonths = [] }) {
  const text = tidy(description);
  const long = text.length > LIMIT;
  const [open, setOpen] = useState(false);

  const months = (Array.isArray(tagMonths) ? tagMonths : [])
    .map((m) => (typeof m === "string" ? m : m?.month || m?.monthTag || m?.name))
    .filter((m) => m && typeof m === "string");

  return (
    <div>
      <h2 className="font-heading text-2xl font-semibold mb-5 tracking-tight">Tour Overview</h2>

      <p
        className={`text-base leading-relaxed text-muted-foreground ${
          long && !open ? "line-clamp-5" : ""
        }`}
        data-testid="text-description"
      >
        {text}
      </p>
      {long && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}

      {months.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
            <CalendarDays className="h-4 w-4 text-primary" /> Best time to visit:
          </span>
          {months.map((m) => (
            <span
              key={m}
              className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
            >
              {m}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default TourOverview;
