import React from "react";

import { cn } from "../../../lib/utils";

import type { ContributionCalendarWeek } from "../../../graphql/queries";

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
const HeatMap = ({ weeks = [] }: { weeks?: ContributionCalendarWeek[] }) => {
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
  };

  return <div style={containerStyle}>{positionNode(weeks, cellSize)}</div>;
};

export default HeatMap;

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
