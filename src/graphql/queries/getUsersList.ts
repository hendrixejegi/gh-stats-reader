import { gql, type TypedDocumentNode } from "@apollo/client";

type GetUsersListQuery = {
  search: {
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
    nodes: {
      login: string;
      id: string;
    }[];
  };
};

type GetUsersListQueryVariables = Record<string, string>;

export const GET_USERS_LIST: TypedDocumentNode<
  GetUsersListQuery,
  GetUsersListQueryVariables
> = gql`
  query GetUsersList($query: String!, $endCursor: String) {
    search(type: USER, query: $query, first: 30, after: $endCursor) {
      nodes {
        ... on User {
          login
          id
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;
