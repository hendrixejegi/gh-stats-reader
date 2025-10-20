import React, { useMemo } from "react";

import { useQuery } from "@apollo/client/react";
import { GET_PROFILE_HEALTH } from "../../graphql/queries";

export const ProfileHealth = function ({ login }: { login: string }) {
  const { data, loading } = useQuery(GET_PROFILE_HEALTH, {
    variables: { login },
  });
  const memoizedUser = useMemo(() => data?.user, [data?.user]);

  return (
    <>
      {loading && <div>Loading...</div>}
      {memoizedUser && (
        <div className="bg-background-50 basis-sm rounded-xl p-4">
          <figure className="mb-4 flex flex-col items-center">
            <img
              src={memoizedUser.avatarUrl}
              width={128}
              height={128}
              className="mb-2 rounded-full"
            />
            <figcaption>
              <span className="text-text-700 text-sm" aria-hidden="true">
                @{memoizedUser.login}
              </span>
              <span className="text-text-950 block font-semibold">
                {memoizedUser.name}
              </span>
            </figcaption>
          </figure>
          <div className="flex justify-between">
            <div className="text-text-950">
              <span className="block font-semibold">
                {memoizedUser.followers.totalCount}
              </span>
              <span>followers</span>
            </div>
            <div className="text-text-950">
              <span className="block font-semibold">
                {memoizedUser.following.totalCount}
              </span>
              <span>following</span>
            </div>
            <div className="text-text-950">
              <span className="block font-semibold">
                {memoizedUser.organizations.totalCount}
              </span>
              <span>organizations</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
