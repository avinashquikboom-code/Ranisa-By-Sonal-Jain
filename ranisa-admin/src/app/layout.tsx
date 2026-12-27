import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AdminProviders } from "@/components/shared/AdminProviders";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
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
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} bg-[#FBF8F0] text-[#172D2B] font-sans antialiased`}>
        <AdminProviders>{children}</AdminProviders>
      </body>
    </html>
  );
}
