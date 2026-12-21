"use client";

import { useEffect, useState } from "react";

type InquiryKind = "advertiser" | "host" | "website";
type Status = "idle" | "sending" | "sent" | "error";

const advertiserTopics = [
  "Promote an ongoing service",
  "Launch a new offer or event",
  "Build local awareness",
  "Not sure yet",
];

const hostTopics = [
  "Cafe or restaurant",
  "Barbershop, salon, or wellness",
  "Fitness center",
  "Waiting room or service lobby",
  "Independent retail",
  "Another customer-facing space",
];

const websiteTopics = [
  "A new business website",
  "Replace an outdated website",
  "A landing page or campaign site",
  "Website forms or automation",
  "Hosting and ongoing updates",
  "Not sure yet",
];

const towns = ["Oxford", "Butner", "Creedmoor", "Stem", "Stovall", "Elsewhere in Granville County", "Outside Granville County"];

export default function InquiryForm({ defaultKind }: { defaultKind: InquiryKind }) {
  const [kind, setKind] = useState<InquiryKind>(defaultKind);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/inquiry", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => setToken(data.token ?? ""))
      .catch(() => setError("The form is still loading. Please refresh and try again."));
  }, []);

  if (status === "sent") {
    return (
      <div className="inquiry-success" role="status">
        <span className="success-mark">✓</span>
        <p className="eyebrow"><span /> Message received</p>
        <h2>Thank you for reaching out.</h2>
        <p>
          Your {kind === "host" ? "host-partner" : kind === "website" ? "website-design" : "advertising"} inquiry is on its way to
          Granville Digital Network. You’ll hear back using the contact details you provided.
        </p>
        <button className="button button-outline" type="button" onClick={() => setStatus("idle")}>Send another inquiry</button>
      </div>
    );
  }

  const topics = kind === "host" ? hostTopics : kind === "website" ? websiteTopics : advertiserTopics;

  return (
    <form
      className="inquiry-form"
      onSubmit={async (event) => {
        event.preventDefault();
        setStatus("sending");
        setError("");
        const fields = Object.fromEntries(new FormData(event.currentTarget));
        try {
          const response = await fetch("/api/inquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...fields, kind, token }),
          });
          const data = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(data.error || "That did not send. Please try again.");
          setStatus("sent");
        } catch (caught) {
          setError(caught instanceof Error ? caught.message : "That did not send. Please try again.");
          setStatus("error");
        }
      }}
    >
      <fieldset className="inquiry-choice">
        <legend>How would you like to connect?</legend>
        <label className={kind === "advertiser" ? "choice-active" : ""}>
          <input type="radio" name="inquiryType" value="advertiser" checked={kind === "advertiser"} onChange={() => setKind("advertiser")} />
          <span><strong>Advertise locally</strong><small>Put my business on the network</small></span>
        </label>
        <label className={kind === "host" ? "choice-active" : ""}>
          <input type="radio" name="inquiryType" value="host" checked={kind === "host"} onChange={() => setKind("host")} />
          <span><strong>Host a screen</strong><small>Explore a display for my venue</small></span>
        </label>
        <label className={kind === "website" ? "choice-active" : ""}>
          <input type="radio" name="inquiryType" value="website" checked={kind === "website"} onChange={() => setKind("website")} />
          <span><strong>Build a website</strong><small>Start or improve my business site</small></span>
        </label>
      </fieldset>

      <div className="field-grid">
        <label><span>Full name *</span><input name="name" autoComplete="name" required placeholder="Your name" /></label>
        <label><span>Business name *</span><input name="business" autoComplete="organization" required placeholder="Your business" /></label>
        <label><span>Email address *</span><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
        <label><span>Phone number</span><input name="phone" type="tel" autoComplete="tel" placeholder="(919) 555-0123" /></label>
        <label><span>Granville community *</span><select name="town" required defaultValue=""><option value="" disabled>Choose a community</option>{towns.map((town) => <option key={town}>{town}</option>)}</select></label>
        <label><span>{kind === "host" ? "Venue type" : kind === "website" ? "Website project" : "Campaign goal"} *</span><select key={kind} name="topic" required defaultValue=""><option value="" disabled>Choose one</option>{topics.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
      </div>

      <label className="field-full">
        <span>{kind === "host" ? "Tell us about your space" : kind === "website" ? "Tell us about the website you need" : "What should local customers notice?"}</span>
        <textarea name="message" rows={5} placeholder={kind === "host" ? "Share a little about your space, customer traffic, and where a screen might fit." : kind === "website" ? "What does your business do, and what should the new website help customers do next?" : "Tell us what you would like to promote and who you hope to reach."} />
      </label>

      <input className="form-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-bright form-submit" type="submit" disabled={status === "sending" || !token}>
        {status === "sending" ? "Sending…" : kind === "host" ? "Send host inquiry →" : kind === "website" ? "Send website inquiry →" : "Send advertising inquiry →"}
      </button>
      <p className="form-privacy">Your details go directly to Granville Digital Network and are not sold or shared.</p>
    </form>
  );
}
