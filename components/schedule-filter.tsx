"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import type { ScheduleKind } from "@/lib/schedule-kinds";

const KINDS: { key: ScheduleKind; label: string }[] = [
  { key: "mahj-101", label: "Mahj 101" },
  { key: "mahj-102", label: "Mahj 102" },
  { key: "mahj-103", label: "Mahj 103" },
  { key: "open-play", label: "Open Play" },
  { key: "more", label: "Leagues & More" },
];

// The address is the one record of the choice, so a shared or reloaded link opens the same
// view. useSyncExternalStore reads it without a hydration mismatch and without setting state
// from an effect; replaceState fires no event of its own, so a press notifies by hand.
const listeners = new Set<() => void>();
const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
};
const readShow = () => new URLSearchParams(window.location.search).get("show") ?? "all";
const showAll = () => "all";

interface ScheduleFilterProps {
  targetId: string;
  counts: Partial<Record<ScheduleKind, number>>;
  total: number;
}

export default function ScheduleFilter({ targetId, counts, total }: ScheduleFilterProps) {
  const group = useRef<HTMLDivElement>(null);
  const requested = useSyncExternalStore(subscribe, readShow, showAll);
  const offered = KINDS.filter((k) => (counts[k.key] ?? 0) > 0);
  const active = offered.find((k) => k.key === requested);
  const show = active ? active.key : "all";

  // A layout effect, so a choice that arrives by an in-site link is applied before the list is
  // shown. It reads the address rather than `show`: while the page hydrates `show` is still "all",
  // and writing that would undo the choice already applied on arrival.
  useLayoutEffect(() => {
    const fromAddress = readShow();
    const applied = KINDS.some((k) => k.key === fromAddress && (counts[k.key] ?? 0) > 0) ? fromAddress : "all";
    document.getElementById(targetId)?.setAttribute("data-show", applied);
    // On a phone the row scrolls sideways, so a choice that arrived in the link may sit off screen.
    const row = group.current;
    const pressed = row?.querySelector('[aria-pressed="true"]');
    if (row && pressed && row.scrollWidth > row.clientWidth) {
      row.scrollLeft += pressed.getBoundingClientRect().left - row.getBoundingClientRect().left - 48;
    }
  }, [targetId, show, counts]);

  const choose = (key: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set("show", key);
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    listeners.forEach((notify) => notify());
    // On a computer the filter stays beside the list as it scrolls. A press from deep in the list
    // would leave the visitor partway down a shorter list, or past its end, so go to its start.
    const list = document.getElementById(targetId);
    if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView({ block: "start" });
  };

  const activeCount = active ? counts[active.key] ?? 0 : total;
  const status = active
    ? `Showing ${activeCount} ${active.label} ${activeCount === 1 ? "session" : "sessions"}`
    : `Showing all ${total} ${total === 1 ? "session" : "sessions"}`;

  return (
    <>
      <div ref={group} className="sched-filter" role="group" aria-label="Show sessions">
        <span className="sched-filter-label">Show:</span>
        <button type="button" className="sched-filter-btn" data-filter="all" aria-pressed={show === "all"} onClick={() => choose("all")} suppressHydrationWarning>
          All <span className="sched-filter-count">({total})</span>
        </button>
        {offered.map((k) => (
          <button key={k.key} type="button" className="sched-filter-btn" data-filter={k.key} aria-pressed={show === k.key} onClick={() => choose(k.key)} suppressHydrationWarning>
            {k.label} <span className="sched-filter-count">({counts[k.key]})</span>
          </button>
        ))}
      </div>
      <p className="sched-sr" role="status" aria-live="polite">{status}</p>
    </>
  );
}
