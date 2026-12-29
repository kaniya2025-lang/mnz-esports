import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getDbPool } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  try {
    const result = await getDbPool().query(
      "SELECT member_id, igid, ign, full_name, email, whatsapp_number, age, gaming_experience, selected_game, additional_information, registered_at, membership_status, status_updated_at FROM members ORDER BY registered_at DESC",
    );
    return NextResponse.json({ members: result.rows });
  } catch (error) {
    console.error("MNZ member list failed:", error);
    return NextResponse.json({ error: "Could not load members." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  try {
    const body = await request.json() as { memberId?: unknown; status?: unknown };
    const memberId = typeof body.memberId === "string" ? body.memberId.trim() : "";
    const status = body.status;
    if (!/^MNZ-\\d{6,}$/.test(memberId) || (status !== "ACTIVE" && status !== "CANCELLED")) {
      return NextResponse.json({ error: "Invalid member ID or membership status." }, { status: 400 });
    }
    const result = await getDbPool().query(
      "UPDATE members SET membership_status = $2, status_updated_at = NOW() WHERE member_id = $1 RETURNING member_id, membership_status",
      [memberId, status],
    );
    if (!result.rowCount) return NextResponse.json({ error: "Member not found." }, { status: 404 });
    return NextResponse.json({ ok: true, member: result.rows[0] });
  } catch (error) {
    console.error("MNZ membership update failed:", error);
    return NextResponse.json({ error: "Could not update membership." }, { status: 500 });
  }
}
