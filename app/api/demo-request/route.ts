/**
 * Demo requests from the marketing site.
 * Stored in the OakVera Workspace Supabase project through the insert-only function
 * public.submit_demo_request (supabase/demo_requests.sql), using the publishable key.
 */
export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Spam trap filled in: pretend it worked.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const lead = {
    p_name: clean(body.name, 120),
    p_business: clean(body.business, 160),
    p_email: clean(body.email, 200).toLowerCase(),
    p_phone: clean(body.phone, 40),
    p_locations: clean(body.locations, 10),
    p_message: clean(body.message, 2000),
    p_product: clean(body.product, 40) || "oakvera",
  };
  if (!lead.p_name || !lead.p_business || !EMAIL.test(lead.p_email)) {
    return Response.json({ error: "Please fill in your name, business and a valid email." }, { status: 400 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    console.error("[demo-request] SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY not set");
    return Response.json({ error: "Our booking form isn't connected yet. Please try again soon." }, { status: 503 });
  }

  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/submit_demo_request`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify(lead),
  });
  if (!res.ok) {
    console.error("[demo-request] insert failed", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "We couldn't send that. Please try again." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
