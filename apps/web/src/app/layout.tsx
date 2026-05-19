import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AIChatWidget from "@/components/interactive/AIChatWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fokrul Islam — AI Engineer | Orchestrating Multimodal AI & Agents",
  description:
    "Building human-centric AI systems that combine local-first intelligence, multimodal agents, vector-powered RAG, Rust/Python orchestration, and full-stack product engineering.",
  keywords: [
    "AI Engineer",
    "Multimodal AI",
    "Local-first AI",
    "RAG",
    "Rust AI",
    "Python AI",
    "Intelliyah AI",
    "Fokrul Islam",
  ],
  authors: [{ name: "Fokrul Islam" }],
  openGraph: {
    title: "Fokrul Islam — AI Engineer",
    description:
      "Building human-centric AI systems: local-first intelligence, multimodal agents, RAG, Rust/Python orchestration.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <AIChatWidget />
      </body>
    </html>
  );
}
