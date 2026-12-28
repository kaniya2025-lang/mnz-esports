import { NextResponse } from "next/server";
import { createAdminSession, verifyAdminPassword } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { password?: unknown };
    const password = typeof body.password === "string" ? body.password : "";
    if (!verifyAdminPassword(password)) {
      return NextResponse.json({ error: "Incorrect owner password." }, { status: 401 });
    }
    const session = createAdminSession();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(session.cookieName, session.value, {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict",
      path: "/", maxAge: session.maxAge,
    });
    return response;
  } catch (error) {
    console.error("MNZ admin login error:", error);
    return NextResponse.json({ error: "Owner login is not configured correctly." }, { status: 503 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("mnz_admin_session", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  return response;
}
