import { gql, type TypedDocumentNode } from "@apollo/client";

export type GetCoreActivityAndContributionsQuery = {
  user: {
    contributionsCollection: {
      totalCommitContributions: number;
      totalPullRequestContributions: number;
      contributionCalendar: {
        weeks: {
          contributionDays: {
            date: string;
            contributionCount: number;
            color: string;
          }[];
        }[];
      };
    };
  };
};

type GetCoreActivityAndContributionsQueryVariables = Record<string, string>;

export type ContributionCalendarWeek =
  GetCoreActivityAndContributionsQuery["user"]["contributionsCollection"]["contributionCalendar"]["weeks"][0];

export const GET_ACTIVITY: TypedDocumentNode<
  GetCoreActivityAndContributionsQuery,
  GetCoreActivityAndContributionsQueryVariables
> = gql`
  query GetActivity($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        totalPullRequestContributions
        contributionCalendar {
          weeks {
            contributionDays {
              color
              contributionCount
              date
            }
          }
        }
      }
    }
  }
`;
