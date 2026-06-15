import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "GS Plywood Industries Pvt. Ltd. | Premium Plywood Manufacturer in Nepal",
  description: "GS Plywood Industries is a leading manufacturer of high-quality plywood, flush doors, and block boards in Aurabani, Sunsari, Nepal. Industrial excellence since inception.",
  keywords: ["Plywood Manufacturer Nepal", "Plywood Factory Sunsari", "Aurabani Plywood Industry", "Commercial Plywood Nepal", "Marine Plywood Nepal", "Waterproof Plywood Nepal"],
  authors: [{ name: "GS Plywood Industries Pvt. Ltd." }],
  openGraph: {
    title: "GS Plywood Industries Pvt. Ltd. | Premium Plywood Manufacturer in Nepal",
    description: "Quality plywood and manufacturing excellence from Nepal.",
    url: "https://gsplywood.com.np",
    siteName: "GS Plywood Industries",
    locale: "en_US",
    type: "website",
  },
};

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <JsonLd />
      </head>
      <body
        className={`${montserrat.variable} ${inter.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
