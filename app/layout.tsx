import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OperatorOS — The AI-Powered Hospitality Operations Platform",
  description:
    "OperatorOS gives bars, restaurants, and multi-venue groups a single intelligent platform to control inventory, costs, ordering, and margins — powered by AI.",
  openGraph: {
    title: "OperatorOS — The AI-Powered Hospitality Operations Platform",
    description:
      "Stop losing margin. Start running a tighter operation. OperatorOS is the intelligence layer for modern hospitality.",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
