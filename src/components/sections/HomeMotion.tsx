"use client";

import { useEffect, useRef } from "react";

export function HomeMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = root.current;
    if (!page || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("arrived");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px 32px" });

    const targets = page.querySelectorAll(
      ".results, .section-title, #experience article, #tech-stack dl > div, #activities article, #contact"
    );
    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove("arrived"));
    };
  }, []);

  return (
    <div ref={root} className="portfolio-home relative flex min-h-screen flex-col items-center">
      {children}
    </div>
  );
}
