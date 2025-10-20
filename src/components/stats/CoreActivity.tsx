import React, { useMemo } from "react";
import dayjs from "dayjs";

import { useQuery } from "@apollo/client/react";
import {
  GET_ACTIVITY,
  type ContributionCalendarWeek,
} from "../../graphql/queries";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

import KpiCard from "../KpiCard";
import HeatMap from "./core-activity/HeatMap";

ChartJS.register(ArcElement, Tooltip, Legend);

const today = dayjs();
const start = today.subtract(364, "days");

export const CoreActivity = ({ login }: { login: string }) => {
  const { data } = useQuery(GET_ACTIVITY, {
    variables: { login, from: start.toISOString(), to: today.toISOString() },
  });
  const memoizedUser = useMemo(() => data?.user, [data?.user]);

  const highestContributionStreak =
    memoizedUser &&
    calcHighestStreak(
      memoizedUser.contributionsCollection.contributionCalendar.weeks,
    );

  const getCommitToPrRatio = function (commits: number, pullRequests: number) {
    const total = commits + pullRequests;
    const commitRatio = Math.round((commits / total) * 100);
    const prRatio = Math.round((pullRequests / total) * 100);
    return [commitRatio, prRatio];
  };

  const doughnutData = {
    labels: ["Commit", "PR"],
    datasets: [
      {
        label: "Commit to Pull Request ratio",
        data: getCommitToPrRatio(
          memoizedUser?.contributionsCollection?.totalCommitContributions ?? 0,
          memoizedUser?.contributionsCollection
            ?.totalPullRequestContributions ?? 0,
        ),
        backgroundColor: ["rgba(255, 99, 132, 0.2)", "rgba(54, 162, 235, 0.2)"],
      },
    ],
  };

  return (
    <>
      {memoizedUser && (
        <>
          <div>
            <div className="grid grid-cols-3 gap-8">
              <KpiCard
                title="Total Commit Contributions"
                body={
                  memoizedUser.contributionsCollection.totalCommitContributions
                }
              />
              <KpiCard
                title="Total Pull Request Contributions"
                body={
                  memoizedUser.contributionsCollection
                    .totalPullRequestContributions
                }
              />
              <KpiCard
                title="Highest Contribution Streak"
                body={highestContributionStreak ?? 0}
              />
            </div>
          </div>
          <div className="w-fit">
            <HeatMap
              weeks={
                memoizedUser.contributionsCollection.contributionCalendar.weeks
              }
            />
            <Doughnut data={doughnutData} />
          </div>
        </>
      )}
    </>
  );
};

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
