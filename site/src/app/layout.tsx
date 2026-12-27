import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

config.autoAddCss = false;

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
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
  title: "RANISA BY SONAL JAIN | Designer Outfits on Rent in Vadodara",
  description:
    "Rent luxury bridal lehengas, wedding gowns, designer sarees, chaniya cholis, and festive wear from RANISA BY SONAL JAIN in Vadodara, Gujarat.",
  keywords: [
    "Ranisa By Sonal Jain",
    "designer outfit rental Vadodara",
    "bridal lehenga on rent",
    "wedding gown rental Gujarat",
    "chaniya choli on rent",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FBF8F0] text-[#172D2B] font-sans">
        <AppProviders>
          <AnnouncementBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
