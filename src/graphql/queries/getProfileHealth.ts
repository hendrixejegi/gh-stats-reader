import { gql, type TypedDocumentNode } from "@apollo/client";

export type GetProfileAndEngagementHealthQuery = {
  user: {
    name: string;
    login: string;
    location: string;
    avatarUrl: string;
    followers: {
      totalCount: number;
    };
    following: {
      totalCount: number;
    };
    organizations: {
      totalCount: number;
    };
  };
};

type GetProfileAndEngagementHealthQueryVariables = Record<string, string>;

export const GET_PROFILE_HEALTH: TypedDocumentNode<
  GetProfileAndEngagementHealthQuery,
  GetProfileAndEngagementHealthQueryVariables
> = gql`
  query GetProfileHealth($login: String!) {
    user(login: $login) {
      name
      login
      location
      avatarUrl
      followers {
        totalCount
      }
      following {
        totalCount
      }
      organizations {
        totalCount
      }
    }
  }
`;
