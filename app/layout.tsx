import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const fustat = localFont({
  variable: "--font-fustat",
  display: "swap",
  src: [
    {
      path: "./fonts/fustat-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/fustat-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/fustat-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/fustat-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/fustat-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
});

const dm_sans = localFont({
  variable: "--font-dm-sans",
  display: "swap",
  src: [
    {
      path: "./fonts/dm-sans-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/dm-sans-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
});

const instrumentSans = localFont({
  variable: "--font-instrument-sans",
  display: "swap",
  src: [
    {
      path: "./fonts/instrument-sans-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: "Looprail - Stablecoin Wallet for Africa's Connected Diaspora",
  description:
    "Send and receive money in 40+ countries with Looprail. The stablecoin wallet that lets you send and spend digital dollars like local cash, whether you're abroad, traveling, or supporting family back home.",
  keywords:
    "stablecoin, wallet, africa, diaspora, remittance, money transfer, digital dollars, cryptocurrency, fintech",
  authors: [{ name: "Looprail Team" }],
  creator: "Looprail",
  publisher: "Looprail",
  robots: "index, follow",
  openGraph: {
    title: "Looprail - Stablecoin Wallet for Africa's Connected Diaspora",
    description:
      "Send and receive money in 40+ countries with Looprail. The stablecoin wallet that lets you send and spend digital dollars like local cash.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fustat.variable} ${dm_sans.variable} ${instrumentSans.variable} antialiased font-fustat overflow-x-hidden`}
      >
        <Header />
        <div className="overflow-hidden">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
