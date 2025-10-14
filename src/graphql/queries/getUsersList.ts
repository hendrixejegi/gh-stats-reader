import { gql, type TypedDocumentNode } from "@apollo/client";

type GetUsersListQuery = {
  search: {
    userCount: number;
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
      hasPreviousPage: boolean;
      startCursor: string;
    };
    nodes: {
      login: string;
      id: string;
      name: string;
      avatarUrl: string;
    }[];
  };
};

type GetUsersListQueryVariables = Record<string, string | null>;

export type SearchResult = GetUsersListQuery["search"];
export type PageInfo = GetUsersListQuery["search"]["pageInfo"];

export const GET_USERS_LIST: TypedDocumentNode<
  GetUsersListQuery,
  GetUsersListQueryVariables
> = gql`
  query GetUsersList($query: String!, $endCursor: String) {
    search(type: USER, query: $query, first: 16, after: $endCursor) {
      userCount
      nodes {
        ... on User {
          login
          id
          name
          avatarUrl
        }
      }
      pageInfo {
        hasNextPage
        endCursor
        hasPreviousPage
        startCursor
      }
    }
  }
`;
