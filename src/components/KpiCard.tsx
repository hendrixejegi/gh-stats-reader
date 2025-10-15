import React from "react";

const KpiCard = ({ title, body }: { title: string; body: string | number }) => (
  <div className="bg-primary-200 flex flex-col gap-4 rounded-2xl p-4">
    <h3 className="font-semibold">{title}</h3>
    <p className="text-3xl">{body}</p>
  </div>
);

export default KpiCard;
