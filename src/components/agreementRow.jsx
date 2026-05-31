import React from "react";

export default function AgreementRow({ children }) {
  return <div className="flex items-start gap-3 text-sm text-[#60371b]"><input type="checkbox" className="mt-1 h-4 w-4" /><span>{children}</span></div>;
}
