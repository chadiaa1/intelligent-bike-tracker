import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Intelligent Bike Tracker",
  description: "Système antivol intelligent pour vélos",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}