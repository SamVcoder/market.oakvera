"use client";

import { useState } from "react";

type State = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

/** Footer newsletter sign-up: one email field and a button. */
export function SubscribeForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong. Please try again.");
      form.reset();
      setState({ kind: "ok", msg: "You're subscribed. Thanks!" });
    } catch (err) {
      setState({ kind: "error", msg: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <form className="subscribe" onSubmit={onSubmit}>
      <label htmlFor="sub-email" className="subscribe-title">Get updates from OakVera</label>
      <div className="subscribe-row">
        <input id="sub-email" name="email" type="email" placeholder="Email address" autoComplete="email" required maxLength={200} />
        <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden />
        <button className="btn btn-lime" type="submit" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <p className={`subscribe-note${state.kind === "error" ? " err" : ""}`} role="status">
        {state.msg ?? "Product news only. Unsubscribe anytime."}
      </p>
    </form>
  );
}
