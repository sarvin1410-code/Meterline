import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Meterline – LLM Cost Optimizer",
  description:
    "Optimize your LLM API spending with intelligent model selection, prompt caching, batch processing, and cost analysis.",
  metadataBase: new URL("https://meterlinellm.vercel.app"),
  openGraph: {
    title: "Meterline – LLM Cost Optimizer",
    description:
      "Understand, compare, and reduce your LLM API costs with Meterline.",
    url: "https://meterlinellm.vercel.app",
    siteName: "Meterline",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meterline – LLM Cost Optimizer",
    description: "Understand, compare, and reduce your LLM API costs.",
  },
};export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}