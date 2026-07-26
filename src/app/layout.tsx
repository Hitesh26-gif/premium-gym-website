import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CursorGlow from "@/components/ui/CursorGlow";

export const metadata: Metadata = {
  title: "FORGE YOURSELF — Premium Elite Gym",
  description:
    "Elite gym experience with cutting-edge equipment, expert trainers, and an atmosphere built for champions. Join 15,000+ members transforming their lives.",
  keywords: [
    "gym",
    "fitness",
    "premium gym",
    "personal training",
    "strength",
    "transformations",
    "membership",
  ],
  authors: [{ name: "FORGE YOURSELF" }],
  openGraph: {
    title: "FORGE YOURSELF — Premium Elite Gym",
    description:
      "Cutting-edge equipment, expert trainers, and an atmosphere built for champions.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ScrollProgress />
        <CursorGlow />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
