import React from "react";

import { cn } from "../../lib/utils";

import type { ContributionCalendarWeek } from "../../graphql/queries";

/**
 * HeatMap
 * Renders a GitHub contribution calendar as a CSS grid.
 *
 * Props:
 *  - weeks: Array of ContributionCalendarWeek where each week contains contributionDays[]
 *
 * Implementation notes:
 *  - Uses an explicit CSS grid with one column per week and 7 rows (days of week).
 *  - Uses stable keys (day.date) instead of random UUIDs to avoid unnecessary remounts.
 *  - Positions cells using inline grid positioning (gridColumnStart / gridRowStart)
 *    to avoid generating dynamic Tailwind classes.
 */
export const HeatMap = ({
  weeks = [],
}: {
  weeks?: ContributionCalendarWeek[];
}) => {
  const weekCount = weeks.length || 0;
  const cellSize = 12;
  const gap = 4;

  const containerStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${Math.max(1, weekCount)}, ${cellSize}px)`,
    gridAutoRows: `${cellSize}px`,
    gap: `${gap}px`,
    backgroundColor: "#ffffff",
    padding: "8px",
    flexShrink: 0,
  };

  const highestContributionStreak = calcHighestStreak(weeks);

  return (
    <div className="flex items-stretch gap-4">
      <div style={containerStyle}>{positionNode(weeks, cellSize)}</div>
      <div className="bg-secondary-50 grow rounded-xl">
        <p className="text-text-950 flex h-full flex-col items-center justify-center gap-4">
          <span>Highest Contribution Streak:</span>
          <span className="text-4xl font-semibold">
            {highestContributionStreak ?? 0}
          </span>
        </p>
      </div>
    </div>
  );
};

function positionNode(weeks: ContributionCalendarWeek[], cellSize: number) {
  const nodes: React.ReactNode[] = [];

  for (let col = 0; col < weeks.length; col++) {
    const days = weeks[col].contributionDays || [];

    for (let row = 0; row < days.length; row++) {
      const day = days[row];
      const color = day?.color || "#ebedf0";

      // Use the date (ISO) as a stable key. Fallback to col-row if missing.
      const key = day?.date ?? `c-${col}-r-${row}`;

      const style: React.CSSProperties = {
        backgroundColor: color,
        gridColumnStart: col + 1,
        gridRowStart: row + 1,
        width: `${cellSize}px`,
        height: `${cellSize}px`,
      };

      nodes.push(
        <div
          key={key}
          style={style}
          className={cn("rounded-sm")}
          title={`${day?.date ?? ""} — ${day?.contributionCount ?? 0} contributions`}
          aria-hidden={false}
        />,
      );
    }
  }

  return nodes;
}

function calcHighestStreak(weeks: ContributionCalendarWeek[]) {
  let currentCount = 0;
  let highestCount = 0;

  weeks.forEach((week) => {
    const weekDays = week.contributionDays;

    for (let i = 0, length = weekDays.length; i < length; i++) {
      if (weekDays[i].contributionCount > 0) {
        currentCount++;
      } else {
        highestCount =
          currentCount > highestCount ? currentCount : highestCount;
        currentCount = 0;
      }
    }
  });

  return highestCount;
}
