"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades content in as it scrolls into view, on every public page.
 * Only content that starts below the fold is hidden (by JS, after load), so crawlers,
 * no-JS visitors and the first screen always see the full page.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const targets = new Set<HTMLElement>();
    document
      .querySelectorAll<HTMLElement>("main section .container-custom > *, main article section .container-custom > *")
      .forEach((el) => targets.add(el));
    const sections = document.querySelectorAll<HTMLElement>("main section");
    sections.forEach((s) => {
      if (!s.querySelector(".container-custom")) targets.add(s);
    });

    const io = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(order++ * 90, 270)}ms`;
          el.classList.add("reveal-in");
          io.unobserve(el);
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -6% 0px" }
    );

    const hidden: HTMLElement[] = [];
    targets.forEach((el) => {
      // Skip anything already on screen (hero) and anything that is itself inside a revealed item.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.classList.add("reveal");
      hidden.push(el);
      io.observe(el);
    });

    return () => {
      io.disconnect();
      hidden.forEach((el) => {
        el.classList.remove("reveal", "reveal-in");
        el.style.transitionDelay = "";
      });
    };
  }, [pathname]);

  return null;
}
