import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SECRET = process.env.FORM_SECRET || process.env.RESEND_API_KEY || "";
const MIN_FILL_MS = 1200;
const MAX_AGE_MS = 1000 * 60 * 60 * 6;
const TOWNS = ["Oxford", "Butner", "Creedmoor", "Stem", "Stovall", "Elsewhere in Granville County", "Outside Granville County"];
const ADVERTISER_TOPICS = ["Promote an ongoing service", "Launch a new offer or event", "Build local awareness", "Not sure yet"];
const HOST_TOPICS = ["Cafe or restaurant", "Barbershop, salon, or wellness", "Fitness center", "Waiting room or service lobby", "Independent retail", "Another customer-facing space"];
const WEBSITE_TOPICS = ["A new business website", "Replace an outdated website", "A landing page or campaign site", "Website forms or automation", "Hosting and ongoing updates", "Not sure yet"];

const sign = (timestamp: string) => createHmac("sha256", SECRET).update(timestamp).digest("hex");

function tokenOk(token: unknown) {
  if (typeof token !== "string") return false;
  const [timestamp, signature] = token.split(".");
  if (!timestamp || !signature || !/^\d+$/.test(timestamp)) return false;
  const age = Date.now() - Number(timestamp);
  if (age < MIN_FILL_MS || age > MAX_AGE_MS) return false;
  if (!SECRET) return true;
  const expected = Buffer.from(sign(timestamp));
  const received = Buffer.from(signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export async function GET() {
  const timestamp = String(Date.now());
  const signature = SECRET ? sign(timestamp) : randomBytes(12).toString("hex");
  return NextResponse.json({ token: `${timestamp}.${signature}` }, { headers: { "Cache-Control": "no-store" } });
}

const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

const clean = (value: unknown, max = 1000) => typeof value === "string"
  ? value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max)
  : "";
const validEmail = (value: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
const containsLink = (value: string) => /(https?:\/\/|www\.|\.(ru|xyz|top)\b)/i.test(value);
const fakeSuccess = () => NextResponse.json({ ok: true });

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 10_000) return NextResponse.json({ error: "That message is too long." }, { status: 413 });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "That request could not be read." }, { status: 400 });
  }

  const allowed = new Set(["kind", "token", "website", "inquiryType", "name", "business", "email", "phone", "town", "topic", "message"]);
  if (Object.keys(body).some((key) => !allowed.has(key))) return fakeSuccess();
  if (body.website || !tokenOk(body.token)) return fakeSuccess();

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return fakeSuccess();

  const kind = clean(body.kind, 20);
  const name = clean(body.name, 80);
  const business = clean(body.business, 120);
  const email = clean(body.email, 120).toLowerCase();
  const phone = clean(body.phone, 40);
  const town = clean(body.town, 60);
  const topic = clean(body.topic, 100);
  const message = clean(body.message, 2500);

  if (kind !== "advertiser" && kind !== "host" && kind !== "website") return NextResponse.json({ error: "Choose how you would like to connect." }, { status: 400 });
  if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (business.length < 2) return NextResponse.json({ error: "Please enter your business name." }, { status: 400 });
  if (!validEmail(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (!TOWNS.includes(town)) return NextResponse.json({ error: "Please choose your Granville community." }, { status: 400 });
  const allowedTopics = kind === "host" ? HOST_TOPICS : kind === "website" ? WEBSITE_TOPICS : ADVERTISER_TOPICS;
  if (!allowedTopics.includes(topic)) return NextResponse.json({ error: "Please choose the option that fits best." }, { status: 400 });
  if ([name, business, message].some(containsLink)) return fakeSuccess();

  const key = process.env.RESEND_API_KEY;
  const destination = process.env.GRANVILLE_FORM_TO || "granvilledigitalnet@gmail.com";
  if (!key) return NextResponse.json({ error: "The demo form is not connected yet. Please try again shortly." }, { status: 503 });

  const label = kind === "host" ? "Host-partner inquiry" : kind === "website" ? "Website-design inquiry" : "Advertising inquiry";
  const host = clean(request.headers.get("host"), 150) || "Granville Digital Network website";
  const text = [
    `${label} from the Granville Digital Network website`,
    "",
    `Name: ${name}`,
    `Business: ${business}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : "Phone: Not provided",
    `Community: ${town}`,
    `${kind === "host" ? "Venue type" : kind === "website" ? "Website project" : "Campaign goal"}: ${topic}`,
    message ? "" : null,
    message || null,
    "",
    `Sent from ${host}. Reply to this email to answer ${name}.`,
  ].filter((line): line is string => line !== null).join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.GRANVILLE_FORM_FROM || "Granville Digital Network website <forms@dfd.llc>",
        to: destination.split(",").map((address) => address.trim()).filter(Boolean),
        reply_to: email,
        subject: `[Granville Digital] ${label} — ${business}`,
        text,
      }),
    });
    if (!response.ok) throw new Error(`Resend returned ${response.status}`);
  } catch (error) {
    console.error("Granville inquiry delivery failed", error);
    return NextResponse.json({ error: "That did not send just now. Please try again in a moment." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
