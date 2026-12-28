"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import { useLanguage } from "@/components/language-provider";

export function Header() {
  const pathname = usePathname();
  const isResume = pathname === "/resume" || pathname === "/resume/";
  const [open, setOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const ko = language === "ko";
  const toggle = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);

  function dismiss() {
    setOpen(false);
    toggle.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;
    const mobile = window.matchMedia("(max-width: 760px)");
    const close = () => setOpen(false);
    const background = document.querySelectorAll<HTMLElement>(
      "body > main:not([inert]), body > footer:not([inert])"
    );
    background.forEach((el) => (el.inert = true));
    navigation.current?.querySelector("a")?.focus({ preventScroll: true });
    mobile.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      background.forEach((el) => (el.inert = false));
      mobile.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <header
      className="mast sticky top-0 z-50 bg-background/95 backdrop-blur print:hidden"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") dismiss();
      }}
    >
      <div
        aria-hidden="true"
        className={open ? "nav-dim expanded" : "nav-dim"}
        onClick={dismiss}
      />
      <div className="container">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          zziny<span>.</span>
        </Link>
        <nav ref={navigation} id="navigation" className={open ? "expanded" : ""}>
          {["Projects", "Experience", "Tech Stack", "About", "Contact"].map((item) => (
            <Link
              key={item}
              href={"/#" + item.toLowerCase().replace(" ", "-")}
              onClick={() => setOpen(false)}
            >
              {item}
              <ArrowUpRight aria-hidden="true" size={22} />
            </Link>
          ))}
        </nav>
        <div className="flex items-center">
          <button
            className="h-10 w-10 text-xs font-bold"
            aria-label={ko ? "Switch to English" : "한국어로 전환"}
            onClick={() => setLanguage(ko ? "en" : "ko")}
          >
            {ko ? "EN" : "KO"}
          </button>
          <ModeToggle />
          {!isResume && (
            <Link
              className="resume-link"
              href="/resume"
              onClick={() => setOpen(false)}
            >
              {ko ? "이력서" : "Résumé"}
              <ArrowUpRight size={16} />
            </Link>
          )}
          <button
            ref={toggle}
            className="menu"
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
