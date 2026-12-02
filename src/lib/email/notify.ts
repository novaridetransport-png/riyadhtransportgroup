import "server-only";
import { site } from "@/config/site";
import { utilityPaths } from "@/config/urls";
import type { BookingInput } from "@/lib/validation/booking";

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

/** Digits for wa.me and tel: links, assuming Saudi numbers when typed as 05XXXXXXXX. */
function phoneDigits(phone: string) {
  const d = phone.replace(/\D/g, "");
  if (d.startsWith("00")) return d.slice(2);
  if (d.startsWith("05") && d.length === 10) return `966${d.slice(1)}`;
  return d;
}

/**
 * Emails the owner a new request with everything needed to call the customer back.
 * The privacy policy names Brevo and ImprovMX as the email providers.
 * Off until all three variables are set. Never throws: the request is already stored.
 */
export async function notifyNewInquiry(id: string, b: BookingInput): Promise<void> {
  const { BREVO_API_KEY, NOTIFY_FROM_EMAIL, NOTIFY_TO_EMAIL } = process.env;
  if (!BREVO_API_KEY || !NOTIFY_FROM_EMAIL || !NOTIFY_TO_EMAIL) return;

  const digits = phoneDigits(b.phone);
  const admin = new URL(utilityPaths.admin, site.url).toString();
  const rows: [string, string][] = [
    ["Name", b.name],
    ["Phone / WhatsApp", b.phone],
    ["Email", b.email || "Not given"],
    ["Pickup", b.pickup],
    ["Destination", b.destination],
    ["Trip", b.tripType === "return" ? `Return, coming back ${b.returnDate}` : "One-way"],
    ["Travel date", `${b.date} at ${b.time}`],
    ["Passengers", b.passengers],
    ["Luggage", b.luggage],
    ["Vehicle", b.vehicle],
    ["Requirements", b.notes || "None"],
    ["Reference", id],
  ];

  const text = [
    "New transfer request",
    "",
    ...rows.map(([k, v]) => `${k}: ${k === "Requirements" ? v : oneLine(v)}`),
    "",
    `WhatsApp: https://wa.me/${digits}`,
    `Call: tel:+${digits}`,
    `Admin: ${admin}`,
  ].join("\n");

  const cell = "padding:8px 12px;border-bottom:1px solid #e4e7ec;vertical-align:top";
  const button = (href: string, label: string, bg: string) =>
    `<a href="${escape(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:10px 16px;border-radius:8px;background:${bg};color:#fff;font-weight:bold;text-decoration:none">${label}</a>`;
  const html = `<div style="font-family:Arial,sans-serif;color:#344054;max-width:600px">
<h2 style="color:#101b32;margin:0 0 4px">New transfer request</h2>
<p style="margin:0 0 16px">${escape(oneLine(b.pickup))} to ${escape(oneLine(b.destination))}, ${escape(b.date)} at ${escape(b.time)}</p>
<p>${button(`https://wa.me/${digits}`, "WhatsApp customer", "#1a9e4b")}${button(`tel:+${digits}`, "Call customer", "#175cd3")}${b.email ? button(`mailto:${b.email}`, "Email customer", "#101b32") : ""}</p>
<table style="border-collapse:collapse;width:100%;font-size:14px">${rows.map(([k, v]) => `<tr><td style="${cell};color:#667085;width:140px">${k}</td><td style="${cell};color:#101b32;white-space:pre-line">${escape(v)}</td></tr>`).join("")}</table>
<p style="margin-top:16px"><a href="${escape(admin)}" style="color:#175cd3">Open the admin area</a></p>
</div>`;

  try {
    const res = await fetch(`${process.env.BREVO_API_URL ?? "https://api.brevo.com"}/v3/smtp/email`, {
      method: "POST",
      headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        sender: { name: site.name, email: NOTIFY_FROM_EMAIL },
        to: [{ email: NOTIFY_TO_EMAIL }],
        ...(b.email && { replyTo: { email: b.email, name: oneLine(b.name) } }),
        subject: `New request: ${oneLine(b.name)}, ${oneLine(b.pickup)} to ${oneLine(b.destination)}, ${b.date}`,
        textContent: text,
        htmlContent: html,
      }),
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) console.error("Inquiry email failed with status", res.status);
  } catch {
    console.error("Inquiry email failed: network");
  }
}
