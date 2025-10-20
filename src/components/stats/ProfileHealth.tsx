import React from "react";

import { type GetProfileAndEngagementHealthQuery } from "../../graphql/queries";

export const ProfileHealth = React.memo(function ({
  data,
}: {
  data: GetProfileAndEngagementHealthQuery;
}) {
  const user = data?.user;

  return (
    <>
      {user && (
        <div className="bg-background-50 basis-sm rounded-xl p-4">
          <figure className="mb-4 flex flex-col items-center">
            <img
              src={user.avatarUrl}
              width={128}
              height={128}
              className="mb-2 rounded-full"
            />
            <figcaption>
              <span className="text-text-700 text-sm" aria-hidden="true">
                @{user.login}
              </span>
              <span className="text-text-950 block font-semibold">
                {user.name}
              </span>
            </figcaption>
          </figure>
          <div className="flex justify-between">
            <div className="text-text-950">
              <span className="block font-semibold">
                {user.followers.totalCount}
              </span>
              <span>followers</span>
            </div>
            <div className="text-text-950">
              <span className="block font-semibold">
                {user.following.totalCount}
              </span>
              <span>following</span>
            </div>
            <div className="text-text-950">
              <span className="block font-semibold">
                {user.organizations.totalCount}
              </span>
              <span>organizations</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
});
