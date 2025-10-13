import { gql, type TypedDocumentNode } from "@apollo/client";

type GetUserIdQuery = {
  user: {
    id: string;
  };
};

type GetUserIdQueryVariables = Record<string, string>;

export const GET_USER_ID: TypedDocumentNode<
  GetUserIdQuery,
  GetUserIdQueryVariables
> = gql`
  query GetUserId($login: String!) {
    user(login: $login) {
      id
    }
  }
`;
