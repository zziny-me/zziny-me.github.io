"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function Footer() {
  const path = usePathname();
  useEffect(() => {
    window.dispatchEvent(new Event("portfolio-navigation"));
  }, [path]);
  return (
    <footer className="border-t border-foreground/10 py-8 print:hidden">
      <div className="container flex flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-sm font-semibold">
          zziny<span className="text-primary">.</span>
        </p>
        <button type="button" hidden data-analytics-settings className="text-xs text-muted-foreground hover:underline">
          분석 쿠키 설정
        </button>
        <p className="text-center text-xs text-muted-foreground md:text-left">
          © {new Date().getFullYear()} Hyejin Jang · Frontend Developer
        </p>
      </div>
    </footer>
  );
}
