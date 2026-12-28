import { NextResponse } from "next/server";
import { getDbPool } from "@/lib/db";

export const runtime = "nodejs";

type RegistrationBody = {
  igid?: unknown; ign?: unknown; fullName?: unknown; email?: unknown; whatsappNumber?: unknown; age?: unknown;
  gamingExperience?: unknown; selectedGame?: unknown; additionalInformation?: unknown; company?: unknown;
};

const cleanText = (value: unknown, maxLength: number) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

const htmlEscapes: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => htmlEscapes[char] || char);

async function notifyOwner(member: Record<string, string>) {
  const apiKey = process.env.RESEND_API_KEY;
  const ownerEmail = process.env.MNZ_OWNER_EMAIL;
  const fromEmail = process.env.MNZ_EMAIL_FROM;
  if (!apiKey || !ownerEmail || !fromEmail) return "not_configured";
  const rows = Object.entries(member).map(([label, value]) =>
    "<tr><td style='padding:10px;border-bottom:1px solid #333;color:#aaa'>" + escapeHtml(label) +
    "</td><td style='padding:10px;border-bottom:1px solid #333;color:#fff'>" + escapeHtml(value) + "</td></tr>",
  ).join("");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: fromEmail, to: [ownerEmail], subject: "New MNZ ESPORTS member — " + member["Member ID"],
        html: "<div style='background:#090909;color:#fff;padding:28px;font-family:Arial'><h1 style='color:#ef233c'>MNZ ESPORTS</h1><h2>New member registration</h2><p>A new member has registered. Full submitted details are below.</p><table style='border-collapse:collapse;width:100%'>" + rows + "</table></div>",
      }),
    });
    if (!response.ok) {
      console.error("MNZ owner email provider returned:", response.status, await response.text());
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error("MNZ owner email failed:", error);
    return "failed";
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as RegistrationBody;
    if (cleanText(body.company, 120)) return NextResponse.json({ ok: true });
    const igid = cleanText(body.igid, 80);\n    const ign = cleanText(body.ign, 80);\n    const fullName = cleanText(body.fullName, 100);
    const email = cleanText(body.email, 254).toLowerCase();
    const whatsappNumber = cleanText(body.whatsappNumber, 30);
    const age = Number(body.age);
    const gamingExperience = cleanText(body.gamingExperience, 40);
    const selectedGame = cleanText(body.selectedGame, 60);
    const additionalInformation = cleanText(body.additionalInformation, 2000);

    if (!igid || !ign || fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      whatsappNumber.length < 7 || whatsappNumber.length > 30 || !Number.isInteger(age) ||
      age < 1 || age > 120 || !gamingExperience || !selectedGame) {
      return NextResponse.json({ error: "Please check your details and complete all required fields." }, { status: 400 });
    }

    const result = await getDbPool().query(
      "INSERT INTO members (igid, ign, full_name, email, whatsapp_number, age, gaming_experience, selected_game, additional_information) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING member_id, registered_at",
      [igid, ign, fullName, email, whatsappNumber, age, gamingExperience, selectedGame, additionalInformation || null],
    );
    const row = result.rows[0] as { member_id: string; registered_at: Date };
    const emailStatus = await notifyOwner({
      "Member ID": row.member_id, "IGID": igid, "EXPERIENCE": gamingExperience,
      "CATEGORY": selectedGame, "IGN": ign, "AGE": String(age), "MOBILE NU": whatsappNumber,
      "FULL NU": fullName, "EMAIL": email,
      "Additional information": additionalInformation || "Not provided",
      "Registration date": new Date(row.registered_at).toISOString(), "Membership status": "ACTIVE",
    });
    return NextResponse.json({
      ok: true, memberId: row.member_id, registeredAt: row.registered_at,
      ownerNotification: emailStatus,
    }, { status: 201 });
  } catch (error) {
    console.error("MNZ registration failed:", error);
    return NextResponse.json({ error: "Registration could not be completed. Please try again in a moment." }, { status: 500 });
  }
}
