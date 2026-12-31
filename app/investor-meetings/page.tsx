import type { Metadata } from "next";
import Link from "next/link";
import CallbackModal, { CallbackButton } from "@/components/investor/CallbackModal";
import "./investor.css";

// Draft page: kept out of search results and the sitemap until the real content is added.
export const metadata: Metadata = {
  title: "Investor Meetings | FounderStreet",
  description: "Placeholder page.",
  robots: { index: false, follow: false },
};

/* ------------------------------------------------------------------ */
/* All the text on this page lives here. Replace the placeholders.     */
/* ------------------------------------------------------------------ */
const content = {
  brand: "FounderStreet",
  phone: "+91 7678558902",
  phoneHref: "tel:+917678558902",
  nav: [
    { label: "Home", href: "#home" },
    { label: "Investor Meetings", href: "#stats" },
    { label: "About Us", href: "#services" },
    { label: "FAQs", href: "#faqs" },
    { label: "Contact Us", href: "#contact" },
  ],
  callbackLabel: "Get a Callback",
  hero: {
    title: "Headline goes here",
    subtitle: "Supporting line goes here",
    caption: "Image caption",
  },
  stats: Array.from({ length: 6 }, () => ({ value: "0", label: "Label" })),
  portfolio: { title: "Portfolio title", items: ["Name", "Name", "Name", "Name", "Name"] },
  equity: { title: "Partners title", items: ["Name", "Name", "Name", "Name", "Name"] },
  debt: { title: "Partners title", items: ["Name", "Name", "Name", "Name", "Name"] },
  services: {
    title: "Our Services",
    items: Array.from({ length: 8 }, () => ({ title: "Service name", text: "Short description of the service goes here." })),
  },
  testimonials: { title: "Testimonials", items: Array.from({ length: 3 }, () => ({ name: "Name", company: "Company" })) },
  stories: { title: "Our Success Stories", count: 3 },
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Get answers to all your questions",
    button: "Know More",
    items: [
      { q: "Question goes here?", a: "Answer goes here." },
      { q: "Question goes here?", a: "Answer goes here." },
    ],
  },
  footer: {
    columns: [
      { title: "Services", links: ["Service", "Service", "Service", "Service", "Service", "Service", "Service", "Service"] },
      { title: "About Us", links: ["About Us"] },
      { title: "Others", links: ["Link", "Link"] },
    ],
    email: "email@example.com",
    office: "Registered office address goes here.",
    cin: "CIN: ",
    gstin: "GSTIN: ",
    policies: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Refund & Cancellation Policy", href: "#" },
      { label: "Terms and Conditions", href: "/terms" },
    ],
    copyright: "FounderStreet · Northville Consulting Group. All rights reserved.",
  },
};

function Tiles({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="iv-section">
      <h2 className="iv-h2">{title}</h2>
      <ul className="iv-tiles">
        {items.map((name, i) => (
          <li key={i}>
            <div className="iv-tile" aria-hidden="true" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const social = [
  { label: "Facebook", bg: "#3b5998", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z", href: "#" },
  { label: "X", bg: "#000", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z", href: "#" },
  { label: "Instagram", bg: "#222", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z", href: "https://www.instagram.com/founderstreet.in/" },
  { label: "LinkedIn", bg: "#0a66c2", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z", href: "#" },
  { label: "YouTube", bg: "#d4252a", path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", href: "#" },
];

export default function InvestorMeetingsPage() {
  const c = content;
  return (
    <div className="iv" id="home">
      <header className="iv-header">
        <a href="#home" className="iv-logo">{c.brand}</a>
        <nav className="iv-nav" aria-label="Main">
          {c.nav.map((n) => (
            <a key={n.label} href={n.href}>{n.label}</a>
          ))}
        </nav>
        <a href={c.phoneHref} className="iv-phone">{c.phone}</a>
        <CallbackButton className="iv-btn">{c.callbackLabel}</CallbackButton>
        <details className="iv-menu">
          <summary aria-label="Menu">☰</summary>
          <div>
            {c.nav.map((n) => (
              <a key={n.label} href={n.href}>{n.label}</a>
            ))}
            <a href={c.phoneHref}>{c.phone}</a>
          </div>
        </details>
      </header>

      <main>
        <section className="iv-hero">
          <div className="iv-hero-text">
            <h1>{c.hero.title}</h1>
            <p>{c.hero.subtitle}</p>
            <CallbackButton className="iv-btn iv-btn-lg">{c.callbackLabel}</CallbackButton>
          </div>
          <figure className="iv-hero-media">
            <div className="iv-ph iv-ph-video" aria-hidden="true" />
            <figcaption>{c.hero.caption}</figcaption>
          </figure>
        </section>

        <section className="iv-stats" id="stats" aria-label="Key numbers">
          {c.stats.map((s, i) => (
            <div key={i}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </section>

        <Tiles {...c.portfolio} />
        <Tiles {...c.equity} />
        <Tiles {...c.debt} />

        <section className="iv-section" id="services">
          <h2 className="iv-h2 iv-underline">{c.services.title}</h2>
          <div className="iv-cards">
            {c.services.items.map((s, i) => (
              <article key={i} className="iv-card">
                <div className="iv-icon" aria-hidden="true" />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="iv-section" id="testimonials">
          <h2 className="iv-serif iv-underline">{c.testimonials.title}</h2>
          <div className="iv-quotes">
            {c.testimonials.items.map((t, i) => (
              <figure key={i} className="iv-quote">
                <div className="iv-avatar" aria-hidden="true" />
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.company}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="iv-section" id="stories">
          <h2 className="iv-serif iv-underline">{c.stories.title}</h2>
          <div className="iv-videos">
            {Array.from({ length: c.stories.count }, (_, i) => (
              <div key={i} className="iv-ph iv-ph-video" aria-hidden="true" />
            ))}
          </div>
        </section>

        <section className="iv-faq" id="faqs">
          <div className="iv-faq-intro">
            <h2>{c.faq.title}</h2>
            <p>{c.faq.subtitle}</p>
            <Link href="#faqs" className="iv-btn-outline">{c.faq.button}</Link>
          </div>
          <div className="iv-faq-list">
            {c.faq.items.map((f, i) => (
              <details key={i}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="iv-footer" id="contact">
        <div className="iv-footer-grid">
          {c.footer.columns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l, i) => (
                  <li key={i}><a href="#home">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4>Contact Us</h4>
            <ul>
              <li><a href={`mailto:${c.footer.email}`}>{c.footer.email}</a></li>
              <li><a href={c.phoneHref}>{c.phone}</a></li>
            </ul>
          </div>
          <div>
            <h4>Registered Office</h4>
            <p>{c.footer.office}</p>
            <p><b>CIN:</b> {c.footer.cin.replace("CIN: ", "")}</p>
            <p><b>GSTIN:</b> {c.footer.gstin.replace("GSTIN: ", "")}</p>
            <div className="iv-social">
              {social.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} style={{ background: s.bg }} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="#fff" aria-hidden="true"><path d={s.path} /></svg>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="iv-footer-bar">
          <div>
            {c.footer.policies.map((p) => (
              <Link key={p.label} href={p.href}>{p.label}</Link>
            ))}
          </div>
          <span>© {new Date().getFullYear()} {c.footer.copyright}</span>
        </div>
      </footer>

      <CallbackModal />
    </div>
  );
}
