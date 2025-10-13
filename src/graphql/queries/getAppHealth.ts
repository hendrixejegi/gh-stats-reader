import { gql, type TypedDocumentNode } from "@apollo/client";

type GetAppHealthQuery = {
  rateLimit: {
    remaining: number;
    limit: number;
    resetAt: string;
  };
};

type GetAppHealthQueryVariables = Record<string, never>;

export const GET_APP_HEALTH: TypedDocumentNode<
  GetAppHealthQuery,
  GetAppHealthQueryVariables
> = gql`
  query GetAppHealth {
    rateLimit {
      remaining
      limit
      resetAt
    }
  }
`;
