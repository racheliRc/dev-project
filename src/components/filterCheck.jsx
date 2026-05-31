import React from "react";

export default function FilterCheck({ checked, onClick, label }) {
  return <button onClick={onClick} className="flex w-full items-center gap-3 text-left text-sm"><span className={`flex h-5 w-5 items-center justify-center rounded border ${checked ? "border-[#60371b] bg-[#60371b] text-white" : "border-gray-400 bg-white"}`}>{checked ? "✓" : ""}</span><span>{label}</span></button>;
}