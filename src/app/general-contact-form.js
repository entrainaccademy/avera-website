"use client";

import { useState } from "react";

const recipient = "averafoodspvtltd@gmail.com";

export default function GeneralContactForm() {
  const [draft, setDraft] = useState("");
  const [composeUrl, setComposeUrl] = useState("");
  const [copied, setCopied] = useState(false);

  function openGmail(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("subject")).trim();
    const body = `Name: ${String(data.get("name")).trim()}\nEmail: ${String(data.get("email")).trim()}\n\n${String(data.get("message")).trim()}`;
    const params = new URLSearchParams({ view: "cm", fs: "1", to: recipient, su: `Avera Foods enquiry — ${subject}`, body });
    const url = `https://mail.google.com/mail/?${params.toString()}`;
    setDraft(`To: ${recipient}\nSubject: Avera Foods enquiry — ${subject}\n\n${body}`);
    setComposeUrl(url);
    setCopied(false);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function copyDraft() {
    try { await navigator.clipboard.writeText(draft); setCopied(true); }
    catch { setCopied(false); }
  }

  return <form className="general-contact-form" onSubmit={openGmail}>
    <div className="general-contact-form-row"><label>Your name<input name="name" autoComplete="name" required/></label><label>Email address<input name="email" type="email" autoComplete="email" required/></label></div>
    <label>What’s this about?<input name="subject" required placeholder="A quick subject"/></label>
    <label>Your message<textarea name="message" rows="5" required placeholder="Tell us a little about your enquiry"/></label>
    <button type="submit">Open in Gmail <span aria-hidden="true">↗</span></button>
    <p className="general-contact-form-note">Review your Gmail draft before sending.</p>
    {draft && <div className="general-contact-form-fallback" role="status"><p>If Gmail didn’t open, use the link or copy your message.</p><a href={composeUrl} target="_blank" rel="noopener noreferrer">Open Gmail draft ↗</a><button type="button" onClick={copyDraft}>{copied ? "Copied" : "Copy message"}</button></div>}
  </form>;
}
