"use client";

import { useRef } from "react";
import { CallbackButton } from "@/components/investor/CallbackModal";

type Item = { label: string; href: string };

/** Full-screen menu for phones and tablets. */
export default function MobileMenu({ nav, phone, phoneHref, logo }: { nav: Item[]; phone: string; phoneHref: string; logo: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <div className="nv-mobile">
      <button type="button" className="nv-iconbtn" aria-label="Open menu" onClick={() => ref.current?.showModal()}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
      </button>
      <dialog ref={ref} className="nv-dialog" aria-label="Menu">
        <div className="nv-dialog-top">
          {logo}
          <button type="button" className="nv-iconbtn" aria-label="Close menu" onClick={close}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
        </div>
        <nav>
          {nav.map((n) => (
            <a key={n.label} href={n.href} onClick={close}>{n.label}</a>
          ))}
        </nav>
        <div className="nv-dialog-bottom">
          <a href={phoneHref} className="nv-dialog-phone">{phone}</a>
          <div onClick={close}>
            <CallbackButton className="nv-btn nv-btn-lg">Get a Callback</CallbackButton>
          </div>
        </div>
      </dialog>
    </div>
  );
}
