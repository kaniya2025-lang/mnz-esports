import { NextResponse } from "next/server";
import { getDbPool } from "@/lib/db";

export const runtime = "nodejs";

type RegistrationBody = {
  fullName?: unknown;
  email?: unknown;
  whatsappNumber?: unknown;
  age?: unknown;
  gamingExperience?: unknown;
  selectedGame?: unknown;
  additionalInformation?: unknown;
  company?: unknown;
};

const cleanText = (value: unknown, maxLength: number) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RegistrationBody;

    // Quietly accept bot submissions without storing them.
    if (cleanText(body.company, 120)) {
      return NextResponse.json({ ok: true });
    }

    const fullName = cleanText(body.fullName, 100);
    const email = cleanText(body.email, 254).toLowerCase();
    const whatsappNumber = cleanText(body.whatsappNumber, 30);
    const age = Number(body.age);
    const gamingExperience = cleanText(body.gamingExperience, 40);
    const selectedGame = cleanText(body.selectedGame, 60);
    const additionalInformation = cleanText(body.additionalInformation, 1000);

    if (
      fullName.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      whatsappNumber.length < 7 ||
      whatsappNumber.length > 30 ||
      !Number.isInteger(age) ||
      age < 1 ||
      age > 120 ||
      !gamingExperience ||
      !selectedGame
    ) {
      return NextResponse.json(
        { error: "Please check your details and complete all required fields." },
        { status: 400 },
      );
    }

    const db = getDbPool();
    const result = await db.query(
      `INSERT INTO members
        (full_name, email, whatsapp_number, age, gaming_experience, selected_game, additional_information)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING member_id, registered_at`,
      [
        fullName,
        email,
        whatsappNumber,
        age,
        gamingExperience,
        selectedGame,
        additionalInformation || null,
      ],
    );

    const member = result.rows[0] as {
      member_id: string;
      registered_at: Date;
    };

    return NextResponse.json(
      {
        ok: true,
        memberId: member.member_id,
        registeredAt: member.registered_at,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("MNZ registration failed:", error);
    return NextResponse.json(
      { error: "Registration could not be completed. Please try again in a moment." },
      { status: 500 },
    );
  }
}