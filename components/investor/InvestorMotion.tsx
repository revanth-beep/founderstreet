"use client";

import { useEffect } from "react";

/** Reveals sections of the investor page as they scroll into view. Only content below the fold is hidden, and only after load. */
export default function InvestorMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const sel = ".nv-h2, .nv-stats > *, .nv-marquee, .nv-services > *, .nv-quotes > *, .nv-faq, .nv-footer .nv-f-brand, .nv-footer .nv-f-col, .nv-footer .nv-f-touch";
    const els = Array.from(document.querySelectorAll<HTMLElement>(`.nv ${sel.split(", ").join(", .nv ")}`)).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    els.forEach((el) => el.classList.add("iv-rv"));
    const io = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(n++, 6) * 80}ms`;
          el.classList.add("iv-in");
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
