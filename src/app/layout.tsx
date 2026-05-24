import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Otur sür – Premium Car Rental",
  description: "Discover and rent premium vehicles with Otur sür. Browse top-tier sports cars, sedans, and SUVs with transparent pricing and instant booking.",
  keywords: "car rental, premium cars, Chevrolet C8, Corvette, vehicle hire",
  openGraph: {
    title: "Otur sür – Premium Car Rental",
    description: "Discover and rent premium vehicles with Otur sür.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
