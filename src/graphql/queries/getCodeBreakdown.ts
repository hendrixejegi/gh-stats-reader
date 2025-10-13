import { gql, type TypedDocumentNode } from "@apollo/client";

type GetRepositoryAndCodeBreakdownQuery = {
  user: {
    repositories: {
      totalCount: number;
      totalDiskUsage: number;
      nodes: {
        issues: {
          totalCount: number;
        };
        stargazerCount: number;
        primaryLanguage: null | { name: string };
        languages: {
          nodes: {
            name: string;
          }[];
        };
      }[];
    };
  };
};

type GetRepositoryAndCodeBreakdownQueryVariables = Record<
  string,
  string | number
>;

export const GET_CODE_BREAKDOWN: TypedDocumentNode<
  GetRepositoryAndCodeBreakdownQuery,
  GetRepositoryAndCodeBreakdownQueryVariables
> = gql`
  query GetCodeBreakdown($login: String!, $first: Int!) {
    user(login: $login) {
      repositories(first: $first) {
        totalCount
        totalDiskUsage
        nodes {
          issues {
            totalCount
          }
          stargazerCount
          primaryLanguage {
            name
          }
          languages(first: $first) {
            nodes {
              name
            }
          }
        }
      }
    }
  }
`;
