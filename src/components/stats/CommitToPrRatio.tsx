import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export const CommitToPrRatio = React.memo(
  ({ commitTotal, prTotal }: { commitTotal: number; prTotal: number }) => {
    const doughnutData = {
      labels: ["Commit", "PR"],
      datasets: [
        {
          label: "Commit to Pull Request ratio",
          data: getCommitToPrRatio(commitTotal, prTotal),
          backgroundColor: [
            "rgba(255, 99, 132, 0.2)",
            "rgba(54, 162, 235, 0.2)",
          ],
        },
      ],
    };
    return <Doughnut data={doughnutData} />;
  },
);

function getCommitToPrRatio(commits: number, pullRequests: number) {
  const total = commits + pullRequests;
  const commitRatio = Math.round((commits / total) * 100);
  const prRatio = Math.round((pullRequests / total) * 100);
  return [commitRatio, prRatio];
}
