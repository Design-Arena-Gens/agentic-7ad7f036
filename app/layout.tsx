import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAP MM Ticket Solver",
  description: "AI-powered solution for SAP MM tickets",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
