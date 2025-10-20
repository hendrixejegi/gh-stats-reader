import React from "react";
import { useParams } from "react-router";

import { ProfileHealth, CoreActivity } from "../components/stats";

export default function StatsPage() {
  const { login } = useParams();

  return (
    login && (
      <main className="font-noto mx-auto min-h-screen max-w-7xl space-y-4 bg-white p-4">
        <div className="flex items-stretch gap-4">
          <ProfileHealth login={login} />
          <CoreActivity login={login} />
        </div>
      </main>
    )
  );
}
