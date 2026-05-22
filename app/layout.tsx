import type { Metadata } from "next";
<<<<<<< HEAD
import { Outfit } from "next/font/google";
import "./globals.css";
import RootTransition from "@/components/ui/RootTransition";
import { AuthProvider } from "@/context/AuthContext";
=======
import {  Outfit, Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import RootTransition from "@/components/ui/RootTransition";
>>>>>>> frontend

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

<<<<<<< HEAD
export const metadata: Metadata = {
  title: "Ceylon Wedding - Curated Photography",
  description: "Find your perfect wedding photographer.",
=======
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ceylon Wedding - Curated Vendors",
  description: "Find your perfect wedding vendors.",
>>>>>>> frontend
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<<<<<<< HEAD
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
=======
    <html lang="en" className={` ${outfit.variable} ${cormorant.variable} ${montserrat.variable}`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
      </head>
      <body className="min-h-screen">
        <RootTransition>{children}</RootTransition>
      </body>
    </html>
  );
}
>>>>>>> frontend
