import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";

export const metadata: Metadata = {
  title: "장혜진 | Frontend Web Developer",
  description:
    "React와 Next.js로 커머스 서비스와 운영 도구를 개발하는 프론트엔드 개발자 장혜진의 포트폴리오입니다.",
  metadataBase: new URL("https://zziny-me.github.io"),
  openGraph: {
    title: "장혜진 | Frontend Web Developer",
    description: "커머스, 운영 자동화, 웹 성능 개선 사례를 소개합니다.",
    url: "https://zziny-me.github.io",
    siteName: "Hyejin Jang Portfolio",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "장혜진 | Frontend Web Developer",
    description: "커머스, 운영 자동화, 웹 성능 개선 사례를 소개합니다.",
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
            <main className="flex-1">{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
