/**
 * Newsletter sign-ups from the footer.
 * Emailed to the team inbox and, when the database function exists, stored via
 * public.submit_demo_request tagged product = "newsletter". Succeeds if either works.
 */
import { notifyTeam, saveLead } from "@/lib/notify";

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

  const [emailed, saved] = await Promise.all([
    notifyTeam(`Newsletter sign-up: ${email}`, [["Email", email]], email),
    saveLead({
      p_name: "Newsletter subscriber", p_business: "Newsletter", p_email: email,
      p_phone: "", p_locations: "", p_message: "", p_product: "newsletter",
    }),
  ]);
  if (!emailed && !saved) {
    return Response.json({ error: "We couldn't sign you up. Please try again." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
