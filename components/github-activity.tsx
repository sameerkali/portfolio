"use client";

import { Github } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Day } from "@/lib/github";

const CELL = 13.5;
const LEFT = 28;
const TOP = 20;
const levels = [
  "text-[#ebedf0] dark:text-[#1b1f20]",
  "text-[#9be9a8] dark:text-[#0e4429]",
  "text-[#40c463] dark:text-[#006d32]",
  "text-[#30a14e] dark:text-[#26a641]",
  "text-[#216e39] dark:text-[#39d353]",
];
// Dates are calendar days, so read and print them in UTC to avoid shifting by timezone.
const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString("en", { ...options, timeZone: "UTC" });

export function GitHubActivity({ user, days }: { user: string; days: Day[] }) {
  const [picked, setPicked] = useState<Day>();
  const scroller = useRef<HTMLDivElement>(null);
  // On narrow screens the calendar overflows, so start at the most recent months.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, []);
  const total = days.reduce((sum, day) => sum + day.count, 0).toLocaleString("en");
  const offset = new Date(days[0].date).getUTCDay();
  const cells = days.map((day, i) => ({ day, week: Math.floor((i + offset) / 7), row: (i + offset) % 7 }));
  const width = LEFT + (cells[cells.length - 1].week + 1) * CELL;
  const months = cells.filter(({ day }) => day.date.endsWith("-01"));

  const pick = (event: React.PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const scale = width / box.width;
    const week = Math.floor(((event.clientX - box.left) * scale - LEFT) / CELL);
    const row = Math.floor(((event.clientY - box.top) * scale - TOP) / CELL);
    const day = week >= 0 && row >= 0 && row < 7 ? days[week * 7 + row - offset] : undefined;
    if (day) setPicked(day);
  };

  return (
    <section aria-labelledby="github-activity" className="mt-14 sm:mt-16">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="github-activity" className="font-serif text-xl font-medium tracking-tight sm:text-2xl">
            GitHub Activity
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-700 dark:text-emerald-400">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {total} contributions
          </span>
        </div>
        <a
          href={`https://github.com/${user}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Github aria-hidden="true" className="h-3.5 w-3.5" />@{user} <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="rounded-xl border border-border p-4 shadow-sm sm:p-5">
        <div ref={scroller} className="overflow-x-auto pb-1" tabIndex={0} role="group" aria-label="Contribution calendar, scrollable">
          <svg
            viewBox={`0 0 ${width} 116`}
            onPointerMove={pick}
            onPointerDown={pick}
            className="block w-full min-w-[580px]"
            role="img"
            aria-label={`${total} GitHub contributions in the last year`}
          >
            {["Mon", "Wed", "Fri"].map((label, i) => (
              <text key={label} x="0" y={43 + i * 2 * CELL} className="fill-muted-foreground font-mono text-[9px]">
                {label}
              </text>
            ))}
            {months.map(({ day, week }) => (
              <text key={day.date} x={LEFT + week * CELL} y="11" className="fill-foreground/75 font-mono text-[10px]">
                {format(day.date, { month: "short" })}
              </text>
            ))}
            {/* One path per colour, not one element per day: 370 elements made the page slow to start. */}
            {levels.map((color, level) => (
              <path
                key={color}
                className={`fill-current stroke-current ${color}`}
                strokeWidth="3"
                strokeLinejoin="round"
                d={cells
                  .filter(({ day }) => day.level === level)
                  .map(({ week, row }) => `M${LEFT + week * CELL + 1.5} ${TOP + row * CELL + 1.5}h8v8h-8z`)
                  .join("")}
              />
            ))}
          </svg>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4 font-mono text-[11px] text-muted-foreground">
          <span>
            {picked
              ? `${picked.count} contribution${picked.count === 1 ? "" : "s"} on ${format(picked.date, { day: "numeric", month: "short", year: "numeric" })}`
              : "Hover or tap a day for details"}
          </span>
          <span className="flex shrink-0 items-center gap-1">
            Less
            {levels.map((level) => (
              <svg key={level} aria-hidden="true" className="h-[9px] w-[9px]">
                <rect width="9" height="9" rx="2" className={`fill-current ${level}`} />
              </svg>
            ))}
            More
          </span>
        </div>
      </div>
    </section>
  );
}
