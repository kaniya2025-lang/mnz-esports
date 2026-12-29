import { auth } from "@/lib/auth/server";

const OWNER_EMAIL = (process.env.MNZ_OWNER_EMAIL || "kaniya2025@gmail.com").trim().toLowerCase();

export async function isAdminRequest(_request?: Request): Promise<boolean> {
  try {
    const { data: session } = await auth.getSession();
    const email = session?.user?.email;
    return typeof email === "string" && email.trim().toLowerCase() === OWNER_EMAIL;
  } catch {
    return false;
  }
}
