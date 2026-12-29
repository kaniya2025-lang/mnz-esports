import type { Metadata } from "next";
import "./globals.css";
import "./hero-title.css";

export const viewport = { width: "device-width", initialScale: 1, maximumScale: 5 };

export const metadata: Metadata = {
  title: "MNZ ESPORTS | Play Bold. Rise Together.",
  description: "Join the MNZ ESPORTS community. Discover upcoming events, players, collaborations and claim your unique member ID.",
  applicationName: "MNZ ESPORTS",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
