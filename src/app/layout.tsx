import type { Metadata } from "next";
import { ClerkProvider } from '@clerk/nextjs';
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saathi - AI Interview Practice Platform",
  description: "Practice interviews with AI-powered feedback and analytics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="antialiased">
          <Navbar />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
