import type { Metadata } from "next";
import "./globals.css";
import { FloatingSideToolbar } from "@/components/floating-side-toolbar";
import { Footer } from "@/components/footer";
import { TopBar } from "@/components/top-bar";

export const metadata: Metadata = {
  title: "Momo Commerce",
  description: "現代化 SSR 電商網站 v1"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body>
        <TopBar />
        {children}
        <FloatingSideToolbar />
        <Footer />
      </body>
    </html>
  );
}
