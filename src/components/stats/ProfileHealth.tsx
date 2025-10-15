import React, { useMemo } from "react";

import { useQuery } from "@apollo/client/react";
import { GET_PROFILE_HEALTH } from "../../graphql/queries";

import KpiCard from "../KpiCard";

export const ProfileHealth = function ({ login }: { login: string }) {
  const { data, loading } = useQuery(GET_PROFILE_HEALTH, {
    variables: { login },
  });

  const memoizedUser = useMemo(() => data?.user, [data?.user]);

  return (
    <>
      {loading && <div>Loading...</div>}
      {memoizedUser && (
        <div>
          <div className="mb-8 space-y-2">
            <img
              src={memoizedUser?.avatarUrl}
              alt={memoizedUser.name}
              width={128}
              height={128}
              className="rounded-full"
            />
            <div className="flex flex-col gap-1">
              <p className="text-sm">@{memoizedUser.login}</p>
              <p className="text-lg font-semibold">{memoizedUser.name}</p>
              <p>{memoizedUser.location}</p>
            </div>
          </div>
          <div>
            <h2 className="mb-8 text-2xl font-semibold">
              Profile & Engagement Health
            </h2>
            <div className="grid grid-cols-3 gap-8">
              <KpiCard
                title="Followers"
                body={memoizedUser.followers.totalCount}
              />
              <KpiCard
                title="Following"
                body={memoizedUser.following.totalCount}
              />
              <KpiCard
                title="Organizations"
                body={memoizedUser.organizations.totalCount}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
