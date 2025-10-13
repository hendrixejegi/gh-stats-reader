import { gql, type TypedDocumentNode } from "@apollo/client";

type GetProfileHealthAndEngagementQuery = {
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

type GetProfileHealthAndEngagementQueryVariables = Record<string, string>;

export const GET_PROFILE_HEALTH: TypedDocumentNode<
  GetProfileHealthAndEngagementQuery,
  GetProfileHealthAndEngagementQueryVariables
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
