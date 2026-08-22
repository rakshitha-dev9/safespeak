import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "SafeSpeak — Talk it out, safely",
  description:
    "SafeSpeak lets you talk anonymously about what's weighing on you, matched with someone who gets it, in your own language.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-50 text-emerald-900 font-sans">
        {children}
      </body>
    </html>
  );
}
