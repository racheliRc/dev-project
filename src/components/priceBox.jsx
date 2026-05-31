import React from "react";
import { formatUSD } from "../public/data.json";
export default function PriceBox({ label, value }) {
  return <div className="rounded-2xl bg-[#fffaeb] p-4 shadow-sm"><div className="text-xs text-gray-500">{label}</div><div className="text-2xl font-bold text-[#60371b]">{formatUSD(value)}</div></div>;
}