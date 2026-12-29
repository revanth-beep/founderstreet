"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2 } from "lucide-react";

type Status = "idle" | "sending" | "done";

const input: React.CSSProperties = {
  width: "100%",
  padding: "0.75rem 0.875rem",
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.18)",
  borderRadius: "6px",
  color: "#FFFFFF",
  fontFamily: "'Inter', sans-serif",
  fontSize: "0.9375rem",
};
const label: React.CSSProperties = {
  display: "block",
  fontFamily: "'Inter', sans-serif",
  fontSize: "0.75rem",
  fontWeight: 600,
  color: "rgba(255,255,255,0.7)",
  marginBottom: "0.3rem",
};

export default function LeadPicker({ services }: { services: string[] }) {
  const [service, setService] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  if (services.length === 0) return null;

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
          phone: f.get("phone"),
          email: f.get("email"),
          website: f.get("website"),
          service,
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

  return (
    <aside
      aria-label="Tell us what you are looking for"
      style={{
        background: "rgba(15,28,20,0.72)",
        border: "1px solid rgba(255,255,255,0.14)",
        borderRadius: "14px",
        padding: "1.5rem",
        backdropFilter: "blur(14px)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
      }}
    >
      {status === "done" ? (
        <div role="status" style={{ textAlign: "center", padding: "1.5rem 0.5rem" }}>
          <span style={{ width: 48, height: 48, borderRadius: "50%", background: "#66BB3F", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }}>
            <Check size={24} color="#fff" />
          </span>
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.375rem", fontWeight: 700, color: "#fff", marginBottom: "0.5rem" }}>
            Thank you!
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem", lineHeight: 1.6, color: "rgba(255,255,255,0.7)" }}>
            We have your details and will get in touch about <strong style={{ color: "#fff" }}>{service}</strong> shortly.
          </p>
        </div>
      ) : (
        <>
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.375rem", fontWeight: 700, color: "#fff", marginBottom: "0.25rem" }}>
            What are you looking for?
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8125rem", color: "rgba(255,255,255,0.55)", marginBottom: "1.125rem" }}>
            {service ? "Tell us how to reach you." : "Pick one and we will get back to you."}
          </p>

          {!service ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "0.5rem" }}>
              {services.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="lead-box"
                  onClick={() => {
                    setService(s);
                    setError("");
                    setTimeout(() => nameRef.current?.focus(), 0);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          ) : (
            <form onSubmit={submit} noValidate={false} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", padding: "0.625rem 0.875rem", background: "rgba(102,187,63,0.18)", border: "1px solid rgba(159,230,112,0.45)", borderRadius: "6px" }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", fontWeight: 600, color: "#CEEAB8" }}>{service}</span>
                <button type="button" onClick={() => { setService(null); setError(""); }} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.7)", textDecoration: "underline" }}>
                  Change
                </button>
              </div>

              <div>
                <label htmlFor="lead-name" style={label}>Your name</label>
                <input ref={nameRef} id="lead-name" name="name" type="text" required minLength={2} maxLength={100} autoComplete="name" style={input} />
              </div>
              <div>
                <label htmlFor="lead-phone" style={label}>Phone number</label>
                <input id="lead-phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" inputMode="tel" style={input} />
              </div>
              <div>
                <label htmlFor="lead-email" style={label}>Email</label>
                <input id="lead-email" name="email" type="email" required maxLength={254} autoComplete="email" style={input} />
              </div>
              {/* Spam trap: hidden from people, bots fill it in. */}
              <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />

              {error && (
                <p role="alert" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8125rem", color: "#FFB4A8" }}>{error}</p>
              )}

              <button type="submit" disabled={status === "sending"} className="btn-primary" style={{ width: "100%", opacity: status === "sending" ? 0.7 : 1, cursor: status === "sending" ? "wait" : "pointer" }}>
                {status === "sending" ? (<><Loader2 size={16} className="animate-spin" /> Sending</>) : (<>Submit <ArrowRight size={16} /></>)}
              </button>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.6875rem", lineHeight: 1.5, color: "rgba(255,255,255,0.45)" }}>
                We will only use your details to contact you about this enquiry. See our <Link href="/privacy" style={{ textDecoration: "underline" }}>privacy policy</Link>.
              </p>
            </form>
          )}
        </>
      )}
    </aside>
  );
}
