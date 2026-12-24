"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { CONTACT_CONTENT } from "@/features/contact/constants/contact-data";

export function Contact() {
  const { language } = useLanguage();
  const content = CONTACT_CONTENT[language];

  return (
    <section id="contact" className="relative w-full bg-[var(--contact-bg)] py-14 text-foreground sm:py-20">
      <div className="container">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          05 — {content.label}
        </p>
        <div className="mt-9 grid gap-8 laptop:grid-cols-[1.2fr_0.8fr] laptop:items-end">
          <div>
            <h2 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-7xl">
              {content.titlePrefix}
              <svg aria-hidden="true" viewBox="0 0 48 48" fill="none">
                <path d="M24 1v46M1 24h46M8 8l32 32M8 40 40 8" stroke="currentColor" strokeWidth="6" />
              </svg>
              <br />
              {content.titleHighlight}?
            </h2>
            <a
              href="mailto:hziny722@naver.com"
              className="mt-7 inline-flex items-center gap-2 border-b border-current pb-1 text-lg font-semibold text-[color:var(--contact-link)] hover:text-primary"
            >
              hziny722@naver.com
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
          <div>
            <p className="max-w-md text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {content.description}
              {language === "ko" ? <br /> : " "}
              {content.subDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {content.contacts.slice(0, 3).map((contact) => (
                <Link
                  key={contact.title}
                  href={contact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 transition-colors hover:text-primary dark:text-slate-300"
                >
                  {contact.title.split(".com")[0]}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
