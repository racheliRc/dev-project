import React from "react";

export default function RegisterSection({ title, description, children }) {
  return <div className="rounded-2xl bg-[#f3f1ed] p-5"><h3 className="text-xl font-bold text-[#60371b]">{title}</h3>{description ? <p className="mt-2 text-sm leading-6 text-gray-700">{description}</p> : null}<div className="mt-4 grid gap-4 md:grid-cols-2">{children}</div></div>;
}