"use client";

import { useState } from "react";

const recipient = "averafoodspvtltd@gmail.com";

export default function ContactEnquiryForm() {
  const [draft, setDraft] = useState("");
  const [composeUrl, setComposeUrl] = useState("");
  const [copied, setCopied] = useState(false);

  function prepareEnquiry(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const details = [
      ["Name", data.get("name")],
      ["Email", data.get("email")],
      ["Phone", data.get("phone")],
      ["City and neighbourhood", data.get("location")],
      ["Property status", data.get("propertyStatus")],
      ["Approximate space", data.get("space")],
      ["Building and location details", data.get("propertyDetails")],
      ["Business experience and plans", data.get("experience")],
    ].filter(([, value]) => String(value || "").trim());
    const body = details.map(([label, value]) => `${label}: ${String(value).trim()}`).join("\n\n");
    const params = new URLSearchParams({ view: "cm", fs: "1", to: recipient, su: "Franchise enquiry — Avera Foods", body });
    const gmailUrl = `https://mail.google.com/mail/?${params.toString()}`;
    setDraft(body);
    setComposeUrl(gmailUrl);
    setCopied(false);
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  }

  async function copyEnquiry() {
    try {
      await navigator.clipboard.writeText(`To: ${recipient}\nSubject: Franchise enquiry — Avera Foods\n\n${draft}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return <form id="enquiry-form" className="franchise-enquiry-form" onSubmit={prepareEnquiry}>
    <div className="franchise-form-row"><label>Full name<input name="name" autoComplete="name" required/></label><label>Email address<input name="email" type="email" autoComplete="email" required/></label></div>
    <div className="franchise-form-row"><label>Phone number<input name="phone" type="tel" autoComplete="tel" required/></label><label>City and neighbourhood<input name="location" autoComplete="address-level2" required/></label></div>
    <div className="franchise-form-row"><label>Do you have a property?<select name="propertyStatus" required defaultValue=""><option value="" disabled>Select an option</option><option>Yes, I own one</option><option>Yes, I have a lease</option><option>I have a site in mind</option><option>Not yet</option></select></label><label>Approximate space, if known<input name="space" placeholder="e.g. 1,200 sq ft"/></label></div>
    <label>Tell us about the building and location<textarea name="propertyDetails" rows="3" placeholder="Access, frontage, nearby activity, or anything else useful" required/></label>
    <label>Your business experience and plans<textarea name="experience" rows="3" placeholder="A brief introduction and what you hope to build"/></label>
    <button type="submit">Open in Gmail <span aria-hidden="true">↗</span></button>
    <p className="franchise-form-note">This opens a Gmail draft addressed to Avera. Review it before sending.</p>
    {draft && <div className="franchise-form-fallback" role="status"><p>If Gmail didn’t open, use the link below or copy the enquiry.</p><a href={composeUrl} target="_blank" rel="noopener noreferrer">Open Gmail draft ↗</a><button type="button" onClick={copyEnquiry}>{copied ? "Copied" : "Copy enquiry"}</button></div>}
  </form>;
}
