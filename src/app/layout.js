import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnalyticsWithConsent from "@/components/AnalyticsWithConsent";

import { Analytics } from "@vercel/analytics/react";
// import { GoogleTagManager } from "@next/third-parties/google";

export const metadata = {
  title: "Dave's Delightful Developments",
  description: "Building delightful, family-first web experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <GoogleTagManager gtmId="GTM-TT9CHWX4" /> */}
      <body className="bg-ddd-cream text-ddd-navy flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Analytics />
        <AnalyticsWithConsent />
        <Footer />
      </body>
    </html>
  );
}