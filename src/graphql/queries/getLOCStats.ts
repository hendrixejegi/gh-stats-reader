import { gql, type TypedDocumentNode } from "@apollo/client";

// LOC - Lines Of Code

type GetLOCStatsQuery = {
  user: {
    id: string;
    repositoriesContributedTo: {
      pageInfo: {
        hasNextPage: boolean;
        endCursor: string;
      };
      nodes: {
        nameWithOwner: string;
        defaultBranch: {
          target: {
            history: {
              pageInfo: {
                hasNextPage: boolean;
                endCursor: string;
              };
              nodes: {
                additions: number;
                deletions: number;
              }[];
            };
          };
        };
      }[];
    };
  };
};

type GetLOCStatsQueryVariables = Record<string, string>;

export const GET_LOC_STATS: TypedDocumentNode<
  GetLOCStatsQuery,
  GetLOCStatsQueryVariables
> = gql`
  query UserLOCStats(
    $login: String!
    $repoCursor: String
    $commitCursor: String
    $userId: ID!
  ) {
    user(login: $login) {
      id
      repositoriesContributedTo(
        first: 100
        after: $repoCursor
        includeUserRepositories: true
        contributionTypes: [COMMIT]
      ) {
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          nameWithOwner
          defaultBranchRef {
            target {
              # Check if the target is a Commit
              ... on Commit {
                history(
                  first: 100
                  after: $commitCursor
                  author: { id: $userId }
                ) {
                  pageInfo {
                    hasNextPage
                    endCursor
                  }
                  nodes {
                    additions
                    deletions
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;
