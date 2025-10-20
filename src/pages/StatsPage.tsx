import React from "react";
import { redirect, useParams } from "react-router";

import { useQuery } from "@apollo/client/react";
import {
  GET_PROFILE_HEALTH,
  type GetProfileAndEngagementHealthQuery,
} from "../graphql/queries";

import { ProfileHealth, CoreActivity } from "../components/stats";

export default function StatsPage() {
  const { login = "" } = useParams();

  const { data: profileHealthData, loading: profileHealthLoading } = useQuery(
    GET_PROFILE_HEALTH,
    {
      variables: { login },
    },
  );

  return (
    login && (
      <main className="font-noto mx-auto min-h-screen max-w-7xl space-y-4 bg-white p-4">
        <div className="flex items-stretch gap-4">
          {!profileHealthLoading && (
            <ProfileHealth
              data={profileHealthData as GetProfileAndEngagementHealthQuery}
            />
          )}
          <CoreActivity login={login} />
        </div>
      </main>
    )
  );
}
