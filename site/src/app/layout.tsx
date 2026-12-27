import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Inter } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

config.autoAddCss = false;

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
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
      className={`${cormorant.variable} ${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className={`${manrope.className} min-h-full w-full flex flex-col bg-[#FBF8F0] text-[#172D2B] font-sans overflow-x-clip`}>
        <AppProviders>
          <AnnouncementBar />
          <Header />
          <main className="flex-1 w-full min-w-0">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
