import React, { useState } from "react";

export default function PreviewImage({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className={`flex items-center justify-center bg-gradient-to-br from-[#60371b] via-[#9d704a] to-[#dcb375] px-4 text-center text-sm font-bold uppercase tracking-[0.18em] text-white ${className}`}>{alt}</div>;
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}