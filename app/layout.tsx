import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aura — AI UGC Videos That Sell",
  description:
    "Turn any product link or script into realistic creator-style UGC videos using AI avatars, voices, and editing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#050505] font-sans antialiased text-white/90">
        {children}
      </body>
    </html>
  );
}
