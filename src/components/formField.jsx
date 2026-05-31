import React from "react";

export default function FormField({ label, type = "text" }) {
  return <label className="mb-5 block text-[#60371b]"><span className="mb-2 block font-semibold">{label}</span><input type={type} className="w-full rounded border border-[#60371b33] bg-[#f3f1ed] px-4 py-3 outline-none" /></label>;
}