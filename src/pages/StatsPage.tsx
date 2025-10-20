import React from "react";
import { useParams } from "react-router";
import dayjs from "dayjs";
import { useQuery } from "@apollo/client/react";
import { GET_PROFILE_HEALTH, GET_ACTIVITY } from "../graphql/queries";
import type {
  GetProfileAndEngagementHealthQuery,
  GetCoreActivityAndContributionsQuery,
} from "../graphql/queries";

import {
  ProfileHealth,
  CoreActivity,
  HeatMap,
  CommitToPrRatio,
} from "../components/stats";

const today = dayjs();
const start = today.subtract(364, "days");

export default function StatsPage() {
  const { login = "" } = useParams();

  // GET profile health data
  const { data: profileHealthData, loading: profileHealthLoading } = useQuery(
    GET_PROFILE_HEALTH,
    {
      variables: { login },
    },
  );

  // GET core activity data
  const { data: coreActivityData } = useQuery(GET_ACTIVITY, {
    variables: { login, from: start.toISOString(), to: today.toISOString() },
  });

  const contributionWeeks =
    coreActivityData?.user.contributionsCollection.contributionCalendar.weeks;

  const commits =
    coreActivityData?.user.contributionsCollection.totalCommitContributions ??
    0;
  const pullRequests =
    coreActivityData?.user.contributionsCollection
      .totalPullRequestContributions ?? 0;

  return (
    login && (
      <main className="font-noto mx-auto min-h-screen max-w-7xl space-y-4 bg-white p-8">
        <div className="flex items-stretch gap-4">
          <ProfileHealth
            data={profileHealthData as GetProfileAndEngagementHealthQuery}
          />

          <CoreActivity
            data={coreActivityData as GetCoreActivityAndContributionsQuery}
          />
        </div>
        <div>
          <HeatMap weeks={contributionWeeks} />
        </div>
        <div>
          <CommitToPrRatio commitTotal={commits} prTotal={pullRequests} />
        </div>
      </main>
    )
  );
}
