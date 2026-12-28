import { NextResponse } from "next/server";
import { getDbPool } from "@/lib/db";
export const runtime = "nodejs";
export async function GET() {
  try {
    const result = await getDbPool().query(
      "SELECT id, title, game_category, description, event_date, registration_url, image_url FROM events WHERE status = 'PUBLISHED' ORDER BY event_date ASC NULLS LAST, created_at DESC"
    );
    return NextResponse.json({ events: result.rows });
  } catch (error) {
    console.error("MNZ public events failed:", error);
    return NextResponse.json({ error: "Could not load events." }, { status: 500 });
  }
}
