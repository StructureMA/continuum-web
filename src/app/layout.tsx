import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const baumans = localFont({
  src: "./fonts/Baumans-Regular.ttf",
  variable: "--font-baumans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "continuum",
    template: "%s — continuum",
  },
  description:
    "A living record of who you are — built slowly, honestly, on your own terms.",
  metadataBase: new URL("https://continuum.life"),
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "continuum",
    description:
      "A living record of who you are — built slowly, honestly, on your own terms.",
    siteName: "continuum",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${baumans.variable} antialiased`}
      >
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
