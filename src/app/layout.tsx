import type { Metadata, Viewport } from "next";
import "./globals.css";
import { appUrl } from "@/lib/server/email";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl()),
  title: "Token Ledger: find out what your LLM bill should be",
  description:
    "Describe your LLM workload and see which cheaper model, caching and batch settings would cut your API bill. Free, no login.",
  openGraph: { title: "Token Ledger: find out what your LLM bill should be", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F1F3EE" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-white">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
