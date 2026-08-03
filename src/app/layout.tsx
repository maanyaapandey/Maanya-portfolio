import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import ThemeProvider from "@/components/layout/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Maanya Pandey — Electrical Engineering",
    template: "%s — Maanya Pandey",
  },
  description:
    "Maanya Pandey is an Electrical Engineering student at San José State University working across AI, embedded systems, robotics, and semiconductors.",
  openGraph: {
    siteName: "Maanya Pandey",
    type: "website",
    title: "Maanya Pandey — Electrical Engineering",
    description:
      "Electrical Engineering student at San José State University — AI, embedded systems, robotics, semiconductors, entrepreneurship.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen pt-12">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
