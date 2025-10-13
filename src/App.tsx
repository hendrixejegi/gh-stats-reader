import React from "react";

import {
  GET_PROFILE_HEALTH,
  GET_ACTIVITY,
  GET_CODE_BREAKDOWN,
  GET_APP_HEALTH,
  GET_LOC_STATS,
  GET_USER_ID,
} from "./graphql/queries";
import { useQuery } from "@apollo/client/react";

export default function App() {
  const { data } = useQuery(GET_APP_HEALTH);

  console.log(data?.rateLimit);
  return <div className="min-h-screen">app</div>;
}
