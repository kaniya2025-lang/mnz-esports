import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans, Inter } from "next/font/google";
import AccountIndicator from "@/app/components/account-indicator";
import "./globals.css";
import "./hero-title.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-dm-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport = { width: "device-width", initialScale: 1, maximumScale: 5 };

export const metadata: Metadata = {
  title: "MNZ ESPORTS | Play Bold. Rise Together.",
  description: "Join the MNZ ESPORTS community. Discover upcoming events, players, collaborations and claim your unique member ID.",
  applicationName: "MNZ ESPORTS",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${barlowCondensed.variable} ${dmSans.variable} ${inter.variable}`}>
        {children}
        <AccountIndicator />
      </body>
    </html>
  );
}
