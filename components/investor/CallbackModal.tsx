"use client";

import { useEffect, useRef, useState } from "react";

const EVENT = "iv-open-callback";

/** A button that opens the callback form. Works from anywhere on the page. */
export function CallbackButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(EVENT))}>
      {children}
    </button>
  );
}

export default function CallbackModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const first = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const show = () => {
      setOpen(true);
      setStatus("idle");
      setError("");
      setTimeout(() => first.current?.focus(), 0);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener(EVENT, show);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(EVENT, show);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          email: f.get("email"),
          phone: f.get("phone"),
          website: f.get("website"),
          service: "Callback request (Investor Meetings page)",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(typeof data.error === "string" ? data.error : "Something went wrong. Please try again.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  if (!open) return null;
  return (
    <div className="iv-overlay" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="iv-modal" role="dialog" aria-modal="true" aria-labelledby="iv-modal-title">
        <button type="button" className="iv-modal-close" aria-label="Close" onClick={() => setOpen(false)}>
          ×
        </button>
        {status === "done" ? (
          <div role="status" style={{ textAlign: "center", padding: "1.5rem 0" }}>
            <h3 id="iv-modal-title">Thank you!</h3>
            <p className="iv-muted">We have your details and will call you back soon.</p>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h3 id="iv-modal-title">Get A Call Back!</h3>
            <p className="iv-muted">Fill out this form with your details and our team will call you to discuss your plans.</p>
            <label htmlFor="iv-name">Full Name*</label>
            <input ref={first} id="iv-name" name="name" type="text" required minLength={2} maxLength={100} autoComplete="name" />
            <label htmlFor="iv-email">Email*</label>
            <input id="iv-email" name="email" type="email" required maxLength={254} autoComplete="email" />
            <label htmlFor="iv-phone">Phone Number (Preferably WhatsApp Number)*</label>
            <input id="iv-phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" inputMode="tel" />
            <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="iv-trap" />
            {error && <p role="alert" className="iv-error">{error}</p>}
            <button type="submit" className="iv-btn iv-btn-block" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Submit"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
