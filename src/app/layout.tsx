import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PSYKAI",
  description:
    "AI-powered psychology guidance and personalized resource discovery platform.",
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
