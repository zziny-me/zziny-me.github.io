"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { CONTACT_CONTENT } from "@/features/contact/constants/contact-data";

export function Contact() {
  const { language } = useLanguage();
  const content = CONTACT_CONTENT[language];

  return (
    <section id="contact" className="relative w-full bg-primary py-16 text-primary-foreground sm:py-24">
      <div className="container">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] opacity-65">
          05 — {content.label}
        </p>
        <div className="mt-12 grid gap-10 laptop:grid-cols-[1.2fr_0.8fr] laptop:items-end">
          <div>
            <h2 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-7xl">
              {content.titlePrefix}
              <br />
              {content.titleHighlight}?
            </h2>
            <a
              href="mailto:hziny722@naver.com"
              className="mt-10 inline-flex items-center gap-2 border-b border-current pb-1 text-lg font-semibold"
            >
              hziny722@naver.com
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
          <div>
            <p className="max-w-md text-lg leading-8 opacity-75">
              {content.description} {content.subDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {content.contacts.slice(0, 3).map((contact) => (
                <Link
                  key={contact.title}
                  href={contact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold opacity-70 transition-opacity hover:opacity-100"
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
