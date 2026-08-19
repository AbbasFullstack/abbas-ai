import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abbas AI — Advanced Neural Intelligence Platform",
  description:
    "Abbas AI is a next-generation AI chatbot platform powered by advanced reasoning. Built with a carbon-black cyberpunk interface, it delivers instant answers, code generation, multi-language support, and contextual conversations.",
  keywords: [
    "Abbas AI",
    "AI chatbot",
    "AI assistant",
    "neural network",
    "carbon theme",
    "cyberpunk AI",
    "ChatGPT alternative",
    "Z.ai alternative",
    "AI platform",
    "conversational AI",
  ],
  authors: [{ name: "Abbas AI Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Abbas AI — Advanced Neural Intelligence Platform",
    description:
      "Next-generation AI chatbot with carbon-black cyberpunk interface. Instant answers, code generation, multi-language support.",
    url: "https://abbas-ai.example.com",
    siteName: "Abbas AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abbas AI — Advanced Neural Intelligence Platform",
    description:
      "Next-generation AI chatbot with carbon-black cyberpunk interface.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
