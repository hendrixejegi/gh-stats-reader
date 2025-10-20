import React from "react";
import type { GetCoreActivityAndContributionsQuery } from "../../graphql/queries";

export const CoreActivity = React.memo(
  ({ data }: { data: GetCoreActivityAndContributionsQuery }) => {
    const user = data?.user;

    const totalContributions =
      (user?.contributionsCollection.totalCommitContributions ?? 0) +
      (user?.contributionsCollection.totalPullRequestContributions ?? 0);

    return (
      <>
        {user && (
          <>
            <div className="flex grow flex-col gap-4">
              <h2 className="text-text-950 text-2xl font-semibold">
                Contributions
              </h2>
              <div className="flex grow items-stretch gap-4 *:basis-1/3">
                <div className="bg-secondary-50 rounded-xl">
                  <p className="text-text-950 flex h-full flex-col items-center justify-center gap-4">
                    <span>Total:</span>
                    <span className="text-4xl font-semibold">
                      {totalContributions}
                    </span>
                  </p>
                </div>
                <div className="bg-secondary-50 rounded-xl">
                  <p className="text-text-950 flex h-full flex-col items-center justify-center gap-4">
                    <span>Commit Contributions:</span>
                    <span className="text-4xl font-semibold">
                      {user.contributionsCollection.totalCommitContributions}
                    </span>
                  </p>
                </div>
                <div className="bg-secondary-50 rounded-xl">
                  <p className="text-text-950 flex h-full flex-col items-center justify-center gap-4">
                    <span>Pull Request Contributions:</span>
                    <span className="text-4xl font-semibold">
                      {
                        user.contributionsCollection
                          .totalPullRequestContributions
                      }
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </>
    );
  },
);
