import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "./contexts/AuthProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CVJob - Votre solution de recrutement en ligne",
  description: "Révolutionnez votre recrutement avec CVJob",
  openGraph: {
    title: "CVJob - Votre solution de recrutement en ligne",
    description: "Révolutionnez votre recrutement avec CVJob",
    siteName: "CVJob",
    url: "https://cvjob.online",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
