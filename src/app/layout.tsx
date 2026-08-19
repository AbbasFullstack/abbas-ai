import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Providers } from "@/components/providers";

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
    "Abbas AI is a next-generation AI chatbot platform built by Abbas Hussain. Real-time chat, trained identity, multi-conversation history, and a carbon-black cyberpunk interface.",
  keywords: [
    "Abbas AI",
    "Abbas Hussain",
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
  authors: [{ name: "Abbas Hussain" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Abbas AI — Advanced Neural Intelligence Platform",
    description:
      "Next-generation AI chatbot with carbon-black cyberpunk interface. Built by Abbas Hussain.",
    url: "https://abbas-ai.example.com",
    siteName: "Abbas AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abbas AI — Advanced Neural Intelligence Platform",
    description:
      "Next-generation AI chatbot with carbon-black cyberpunk interface. Built by Abbas Hussain.",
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
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
