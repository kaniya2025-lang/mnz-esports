import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MNZ ESPORTS | Join the Next Level",
  description:
    "Register with MNZ ESPORTS. Join the community, represent your game, and get your unique member ID.",
  applicationName: "MNZ ESPORTS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}