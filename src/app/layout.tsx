import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Memoir — AI Note Taker",
  description: "Turn conversations into clear, actionable notes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
