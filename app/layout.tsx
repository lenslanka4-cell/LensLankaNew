import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import RootTransition from "@/components/ui/RootTransition";
import { AuthProvider } from "@/context/AuthContext";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ceylon Wedding - Curated Photography",
  description: "Find your perfect wedding photographer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable}`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen">
        <AuthProvider>
          <RootTransition>{children}</RootTransition>
        </AuthProvider>
      </body>
    </html>
  );
}