import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// --- Global Components ---
import AppShell from "./components/AppShell";

// --- Font Configuration ---
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// --- App Metadata ---
export const metadata: Metadata = {
  metadataBase: new URL("https://www.ardaycaawiye.org"),
  robots: { index: false, follow: false },
  title: "Arday Caawiye",
  description: "The ultimate student study hub and battle arena.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-indigo-500/30">
        
        <AppShell>{children}</AppShell>
        
      </body>
    </html>
  );
}