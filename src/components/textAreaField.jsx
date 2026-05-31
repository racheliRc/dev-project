 import React from "react";
 
 export default function TextAreaField({ label }) {
  return <label className="mb-5 block text-[#60371b]"><span className="mb-2 block font-semibold">{label}</span><textarea rows={5} className="w-full rounded border border-[#60371b33] bg-[#f3f1ed] px-4 py-3 outline-none" placeholder="How can we help?" /></label>;
}