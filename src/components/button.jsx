import React from "react";

 export default function Button({ children, onClick, variant = "primary", className = "", type = "button", disabled = false }) {
  const base = "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition";
  const style = variant === "gold" ? "bg-[#dcb375] text-[#60371b] hover:bg-[#caa15e]" : variant === "outline" ? "border border-[#60371b] text-[#60371b] hover:bg-[#f7f0dc]" : "bg-[#60371b] text-white hover:bg-[#4d2c16]";
  return <button type={type} disabled={disabled} onClick={onClick} className={`${base} ${style} ${disabled ? "cursor-not-allowed opacity-50" : ""} ${className}`}>{children}</button>;
}