import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UX Research Dashboard",
  description: "A local-first research dashboard demo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

