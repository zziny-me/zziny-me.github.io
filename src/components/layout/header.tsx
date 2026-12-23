"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import { useLanguage } from "@/components/language-provider";

export function Header() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const ko = language === "ko";
  return (
    <header
      className="mast sticky top-0 z-50 bg-background/95 backdrop-blur print:hidden"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="container">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          zziny<span>.</span>
        </Link>
        <nav id="navigation" className={open ? "expanded" : ""}>
          {["Projects", "Experience", "About", "Contact"].map((item) => (
            <Link
              key={item}
              href={"/#" + item.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {item}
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
          <Link
            className="resume-link"
            href="/resume"
            onClick={() => setOpen(false)}
          >
            {ko ? "이력서" : "Résumé"}
            <ArrowUpRight size={16} />
          </Link>
          <button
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
