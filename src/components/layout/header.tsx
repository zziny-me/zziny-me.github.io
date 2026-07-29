"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import MenuItem from "../ui/menuItem";
import { cn } from "@/lib/utils";

const menuItems = [
  { href: "/#about", hash: "#about", label: "About" },
  { href: "/#experience", hash: "#experience", label: "Experience" },
  { href: "/#projects", hash: "#projects", label: "Projects" },
  { href: "/#contact", hash: "#contact", label: "Contact" },
  { href: "/resume", label: "Resume" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage } = useLanguage();
  const [hash, setHash] = useState<string>("");

  useEffect(() => {
    const updateHash = () => {
      setHash(window.location.hash);
    };

    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, [isMenuOpen]);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 40);

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header
      className={cn(
        "sticky z-50 mx-auto overflow-hidden print:hidden",
        "header-transition transition-[top,width,border-radius,background-color,box-shadow,border-color] duration-1000",
        isScrolled
          ? "top-2.5 w-[calc(100%-2rem)] max-w-[1360px] rounded-2xl border border-white/25 bg-background/70 shadow-[0_12px_40px_-18px_rgba(30,22,16,0.28)] backdrop-blur-2xl dark:border-white/10"
          : "top-0 w-full rounded-none border-b border-foreground/10 bg-background/90 backdrop-blur-xl"
      )}
    >
      <div
        className={cn(
          "header-transition container flex items-center justify-between transition-[height,padding] duration-1000",
          isScrolled ? "h-[60px] px-5 sm:px-7" : "h-16"
        )}
      >
        <div className="flex items-center gap-x-6">
          <Link className="flex items-center space-x-2" href="/">
            <span
              className={cn(
                "header-transition font-semibold tracking-[-0.04em] sm:inline-block transition-[font-size] duration-1000",
                isScrolled ? "text-[19px]" : "text-xl"
              )}
            >
              Hyejin<span className="text-primary">.</span>
            </span>
          </Link>

          <nav className="hidden laptop:flex items-center gap-7 text-sm font-medium pt-1">
            {menuItems.map((item) => (
              <MenuItem key={item.label} href={item.href} label={item.label} />
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-x-2">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLanguage(language === "ko" ? "en" : "ko")}
              title={language === "ko" ? "Switch to English" : "한국어로 전환"}
            >
              <span className="font-bold text-xs">
                {language === "ko" ? "KR" : "EN"}
              </span>
            </Button>
            <ModeToggle />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="laptop:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "laptop:hidden overflow-hidden bg-background/75 backdrop-blur-2xl transition-all duration-500",
          isMenuOpen
            ? "max-h-[400px] overflow-auto border-t border-foreground/10"
            : "max-h-0"
        )}
      >
        <nav className="flex flex-col gap-y-4 p-4">
          {menuItems.map((item) => (
            <MenuItem
              key={item.label}
              href={item.href}
              label={item.label}
              isSelected={item.hash ? hash === item.hash : false}
              onClick={() => {
                setTimeout(() => setIsMenuOpen(false), 200);
              }}
            />
          ))}
        </nav>
      </div>
    </header>
  );
}
