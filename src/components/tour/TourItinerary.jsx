"use client";
import { useMemo, useState } from "react";
import { ChevronDown, ChevronsDownUp, ChevronsUpDown, Clock, Flag, MapPin } from "lucide-react";
import Image from "next/image";

const clean = (s) => (s || "").replace(/^[-→\s]+/, "").trim();

export default function TourItinerary({ itinerary }) {
  const days = useMemo(() => {
    if (!Array.isArray(itinerary)) return [];
    return itinerary.map((day, idx) => {
      const blocks =
        Array.isArray(day?.blocks) && day.blocks.length > 0
          ? day.blocks
          : [
              {
                title: day?.title || "",
                activity: day?.activity || "",
                notes: day?.notes || "",
                time: day?.time || "",
                image: day?.image || "",
              },
            ];
      return {
        key: day?.day || String(idx + 1),
        title: clean(day?.title || blocks?.[0]?.title) || `Day ${idx + 1}`,
        blocks,
      };
    });
  }, [itinerary]);

  const [open, setOpen] = useState(() => new Set(days[0] ? [days[0].key] : []));

  const toggle = (key) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const allOpen = days.length > 0 && days.every((d) => open.has(d.key));
  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(days.map((d) => d.key)));

  if (!days.length) return null;

  return (
    <div>
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            Detailed Itinerary
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {days.length}-day plan · tap a day for details
          </p>
        </div>
        {days.length > 1 && (
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30">
            {allOpen ? (
              <ChevronsDownUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronsUpDown className="h-3.5 w-3.5" />
            )}
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        )}
      </div>

      <ol className="rounded-2xl border border-border bg-card p-2 shadow-xs sm:p-3">
        {days.map((day, idx) => {
          const isOpen = open.has(day.key);
          const isFirst = idx === 0;
          const isLast = idx === days.length - 1;
          const MarkerIcon = isFirst ? MapPin : isLast ? Flag : null;

          return (
            <li key={day.key} className="relative">
              {/* timeline line joining the day markers */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 left-[31px] top-[52px] w-px bg-border sm:left-[35px]"
                />
              )}

              <button
                type="button"
                onClick={() => toggle(day.key)}
                aria-expanded={isOpen}
                data-testid={`day-header-${day.key}`}
                className={`group flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 sm:px-4 ${
                  isOpen ? "bg-primary/[0.05]" : "hover:bg-muted/50"
                }`}>
                <span
                  className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 text-sm font-semibold transition-colors ${
                    isOpen
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-primary/25 bg-card text-primary group-hover:border-primary/50"
                  }`}>
                  {MarkerIcon && !isOpen ? <MarkerIcon className="h-4 w-4" /> : idx + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-primary/80">
                    Day {idx + 1}
                    {isFirst && " · Arrival"}
                    {isLast && days.length > 1 && " · Departure"}
                  </span>
                  <span className="mt-0.5 block font-sans text-[15px] font-medium leading-snug text-foreground sm:text-base">
                    {day.title}
                  </span>
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-primary" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="animate-in fade-in-0 slide-in-from-top-1 space-y-3 pb-4 pl-[68px] pr-3 pt-1 duration-300 sm:pl-[72px] sm:pr-4">
                  {day.blocks.map((block, i) => {
                    const blockTitle = clean(block.title);
                    const activity = clean(block.activity);
                    // the first block usually repeats the day title: don't show it twice
                    const showTitle = blockTitle && !(i === 0 && blockTitle === day.title);
                    if (!showTitle && !activity && !block.time && !block.notes && !block.image)
                      return null;
                    return (
                      <div key={i} className="flex gap-4">
                        <div className="min-w-0 flex-1">
                          {showTitle && (
                            <h4 className="mb-1 text-sm font-semibold text-foreground">{blockTitle}</h4>
                          )}
                          {activity && (
                            <p className="text-sm leading-relaxed text-muted-foreground">{activity}</p>
                          )}
                          {(block.time || block.notes) && (
                            <div className="mt-2 flex flex-wrap gap-2 text-xs">
                              {block.time && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 px-2.5 py-1 font-medium text-foreground/80">
                                  <Clock className="h-3 w-3 text-primary" />
                                  {block.time}
                                </span>
                              )}
                              {block.notes && (
                                <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 font-medium text-amber-800">
                                  {block.notes}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        {block.image && (
                          <Image
                            src={block.image}
                            alt={blockTitle || day.title}
                            width={160}
                            height={112}
                            className="hidden h-24 w-32 shrink-0 rounded-xl border border-border object-cover sm:block"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
