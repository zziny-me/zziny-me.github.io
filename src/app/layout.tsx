import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";

const shareImage = {
  url: "/og.png?v=3",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "zziny · 프론트엔드 개발자 장혜진 포트폴리오",
};

export const metadata: Metadata = {
  title: "장혜진 | Frontend Web Developer",
  description:
    "0에서 1을 만들어가는 프론트엔드 개발자, 장혜진입니다.",
  verification: {
    google: "3L6HvhWJ0FJPTmGPmKBc27S9riKmKmVESYhMZX8FPNY",
    other: { "msvalidate.01": "CB4DC240BA2D862C60F7F7EF3447B8E3" },
  },
  metadataBase: new URL("https://about.zziny.me"),
  alternates: { canonical: "./" },
  openGraph: {
    images: [shareImage],
    title: "장혜진 | Frontend Web Developer",
    description: "0에서 1을 만들어가는 프론트엔드 개발자, 장혜진입니다.",
    url: "./",
    siteName: "Hyejin Jang Portfolio",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    images: [shareImage],
    card: "summary_large_image",
    title: "장혜진 | Frontend Web Developer",
    description: "0에서 1을 만들어가는 프론트엔드 개발자, 장혜진입니다.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased flex flex-col"
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <Header />
            <main className="flex-1">
              <div id="cookie-slot" className="print:hidden" />
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
        <Script src="/analytics.js?v=3" strategy="afterInteractive" />
      </body>
    </html>
  );
}
