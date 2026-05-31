import React from "react";

export default function LegalAgreementText({ setScreen }) {
  return <>{"I agree to the "}<button type="button" onClick={() => setScreen("privacy")} className="font-semibold underline">Privacy Policy</button>{" and "}<button type="button" onClick={() => setScreen("terms")} className="font-semibold underline">Terms & Conditions</button></>;
}