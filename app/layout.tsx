import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EmotionAI — Natural Language Emotion Classifier",
  description:
    "Production-grade NLP emotion classification web application trained on multi-class emotional text data with 88.97% test accuracy.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <body className="min-h-screen bg-[#090a0f] text-slate-100 antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
