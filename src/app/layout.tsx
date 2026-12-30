import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Akshara Kolipaka",
  description: "Aspiring Software Engineer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="relative dark scroll-smooth">
      <head>
        <link rel="preload" href="/fonts/ClashDisplay-Regular.woff" as="font" type="font/woff" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-black text-white">
        <a href="#main-content" className="sr-only fixed left-4 top-4 z-[6000] rounded-lg bg-blue-400 px-4 py-3 text-black focus:not-sr-only">Skip to content</a>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
