/**
 * Newsletter sign-ups from the footer.
 * Stored through the same insert-only function as demo requests
 * (public.submit_demo_request), tagged product = "newsletter".
 */
export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  // Spam trap filled in: pretend it worked.
  if (typeof body.website === "string" && body.website.trim()) return Response.json({ ok: true });

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 200) : "";
  if (!EMAIL.test(email)) return Response.json({ error: "Please enter a valid email." }, { status: 400 });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    console.error("[subscribe] SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY not set");
    return Response.json({ error: "Sign-ups aren't open yet. Please try again soon." }, { status: 503 });
  }

  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/submit_demo_request`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      p_name: "Newsletter subscriber", p_business: "Newsletter", p_email: email,
      p_phone: "", p_locations: "", p_message: "", p_product: "newsletter",
    }),
  });
  if (!res.ok) {
    console.error("[subscribe] insert failed", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "We couldn't sign you up. Please try again." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
