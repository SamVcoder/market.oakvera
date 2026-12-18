"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

type State = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

export function DemoForm({ product = "voice-r", heading = "Schedule your personalized demonstration." }: { product?: string; heading?: string }) {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, product }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong. Please try again.");
      form.reset();
      setState({ kind: "ok", msg: "Thanks! We'll be in touch within one business day." });
    } catch (err) {
      setState({ kind: "error", msg: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate={false}>
      <ArrowUpRight size={26} color="var(--lime)" aria-hidden />
      <h3 style={{ marginTop: 14 }}>{heading}</h3>
      <div className="field-row">
        <div className="field">
          <label htmlFor="d-name">Your name</label>
          <input id="d-name" name="name" autoComplete="name" required maxLength={120} />
        </div>
        <div className="field">
          <label htmlFor="d-biz">Restaurant or business</label>
          <input id="d-biz" name="business" autoComplete="organization" required maxLength={160} />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="d-email">Email</label>
          <input id="d-email" name="email" type="email" autoComplete="email" required maxLength={200} />
        </div>
        <div className="field">
          <label htmlFor="d-phone">Phone</label>
          <input id="d-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="d-loc">Locations</label>
        <select id="d-loc" name="locations" defaultValue="1">
          <option value="1">1 location</option>
          <option value="2-5">2–5 locations</option>
          <option value="6+">6 or more</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="d-msg">Anything we should know? (optional)</label>
        <textarea id="d-msg" name="message" maxLength={2000} />
      </div>
      {/* Spam trap: humans never see or fill this. */}
      <div className="hp" aria-hidden>
        <label htmlFor="d-web">Website</label>
        <input id="d-web" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn-lime" type="submit" disabled={state.kind === "sending"}>
        {state.kind === "sending" ? "Sending…" : "Book a demo"}
      </button>
      <p className="form-msg" role="status" data-kind={state.kind}>{state.msg}</p>
    </form>
  );
}
