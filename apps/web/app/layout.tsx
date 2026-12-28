import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Explore Cambo",
  description: "Discover Cambodia and plan your trip.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
