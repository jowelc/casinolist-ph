import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CasinoList PH – Discover casinos across the Philippines.",
  description: "Browse, search, and review casinos across the Philippines. A directory platform for adult visitors 21+.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: "#080e1a", minHeight: "100vh" }}>{children}</body>
    </html>
  );
}
