import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Balloon Shop Admin",
  description: "Order management panel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
