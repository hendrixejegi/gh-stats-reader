import React from "react";
import { useParams } from "react-router";

import { ProfileHealth } from "../components/stats";

export default function StatsPage() {
  const { login } = useParams();

  return (
    login && (
      <main className="bg-primary-100 font-inter min-h-screen space-y-8 p-8">
        <ProfileHealth login={login} />
      </main>
    )
  );
}
