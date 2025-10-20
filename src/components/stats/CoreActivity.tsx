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

  const totalContributions =
    (memoizedUser?.contributionsCollection.totalCommitContributions ?? 0) +
    (memoizedUser?.contributionsCollection.totalPullRequestContributions ?? 0);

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
          <div className="flex grow flex-col gap-4">
            <h2 className="text-text-950 text-2xl font-semibold">
              Total Contributions: {totalContributions}
            </h2>
            <div className="flex grow items-stretch gap-4 *:basis-1/3">
              <div className="bg-secondary-50 rounded-xl">
                <p className="text-text-950 flex h-full flex-col items-center justify-center gap-4">
                  <span>Commit Contributions:</span>
                  <span className="text-4xl font-semibold">
                    {
                      memoizedUser.contributionsCollection
                        .totalCommitContributions
                    }
                  </span>
                </p>
              </div>
              <div className="bg-secondary-50 rounded-xl">
                <p className="text-text-950 flex h-full flex-col items-center justify-center gap-4">
                  <span>Pull Request Contributions:</span>
                  <span className="text-4xl font-semibold">
                    {
                      memoizedUser.contributionsCollection
                        .totalPullRequestContributions
                    }
                  </span>
                </p>
              </div>
              <div className="bg-secondary-50 rounded-xl">
                <p className="text-text-950 flex h-full flex-col items-center justify-center gap-4">
                  <span>Highest Contribution Streak:</span>
                  <span className="text-4xl font-semibold">
                    {highestContributionStreak ?? 0}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* <div className="w-fit">
            <HeatMap
              weeks={
                memoizedUser.contributionsCollection.contributionCalendar.weeks
              }
            />
            <Doughnut data={doughnutData} />
          </div> */}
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
