import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { AdminProviders } from "@/components/shared/AdminProviders";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RANISA Admin Panel | Designer Outfit Rental Management",
  description:
    "Operations, bookings, inventory, payments, returns, and analytics dashboard for RANISA BY SONAL JAIN.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="bg-[#FBF8F0] text-[#172D2B] antialiased">
        <AdminProviders>{children}</AdminProviders>
      </body>
    </html>
  );
}
