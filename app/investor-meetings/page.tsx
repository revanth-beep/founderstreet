import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CallbackModal, { CallbackButton } from "@/components/investor/CallbackModal";
import MobileMenu from "@/components/investor/MobileMenu";
import { WhatsAppIcon, LinkedInIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import "./investor.css";
import { TrendingUp, Gift, Landmark, Presentation, FileText, BadgeCheck, HandCoins } from "lucide-react";
import InvestorMotion from "@/components/investor/InvestorMotion";

// Draft page: kept out of search results and the sitemap until it is finished.
export const metadata: Metadata = {
  title: "Investor Meetings | FounderStreet",
  description: "Get direct one-to-one meetings with investors. Raise equity, debt and grant funding with FounderStreet.",
  robots: { index: false, follow: false },
};

/* All the text on this page lives here. Logos and photos are added later. */
const content = {
  phone: "+91 76785 58902",
  phoneHref: "tel:+917678558902",
  whatsappHref: "https://wa.me/917678558902",
  nav: [
    { label: "Home", href: "#top" },
    { label: "Investor Meetings", href: "#startup-portfolio" },
    { label: "About Us", href: "/about" },
    { label: "FAQs", href: "#faqs" },
    { label: "Contact Us", href: "/contact" },
  ],
  hero: {
    title: "Get direct one-to-one meetings with investors",
    subtitle: "Raise Equity, Debt & Grant Funding!",
    imageNote: "Meeting picture coming soon",
    caption: "[Investor name]",
  },
  stats: [
    { value: "904", label: "Active investors" },
    { value: "₹30 Cr", label: "Value of term sheets signed" },
    { value: "56", label: "Pitch decks and business plans prepared or reviewed" },
    { value: "108", label: "Startups assisted for fundraising" },
    { value: "6", label: "Debt partners" },
    { value: "11", label: "MOUs signed" },
  ],
  // Names are shown in the boxes until the logo images are added. "" = unnamed box.
  portfolio: ["Aurezzi", "Bijliride", "Bytescare", "Dharmayana", "Fraghill", "Healthism", "Indus Vision", "Kaidoo Kids", "Lililo", "My Soul", "", "Proxgy", "SmartSentry", "Sonik Mobility", "Urvann", "WiserStack"],
  equity: ["", "Atomic Capital", "Bessemer Venture Partners", "Elevation", "FAAD", "GUS Global Services", "", "Inflexor", "Kae Capital", "Mistry Ventures", "Prath", "", "Sprout Venture Partners", "Sun Icon", "The Chennai Angels"],
  debt: ["", "HDFC Bank", "ICICI Bank", "Recur", "Standard Chartered"],
  services: [
    { title: "Equity Funding", text: "Raise from investors who back businesses like yours. We shortlist from a network of 900+ investors, make the introductions and set up the meetings. We then support you through due diligence, valuation and the term sheet." },
    { title: "Grant Funding", text: "Get funding without giving up equity. We find the government and private schemes that suit your business and check that you are eligible. Our team then prepares and files the application from start to finish." },
    { title: "Debt Funding", text: "Borrow for growth and keep your ownership. We help you choose between bank loans, overdrafts, venture debt and revenue-based finance. We prepare your papers and work with the lender alongside you." },
    { title: "Pitch Deck", text: "Tell your story in a way investors can follow. We build your deck from the numbers up, covering the problem, market, traction, financials and the ask. Already have a deck? We review it and send you clear feedback." },
    { title: "Business Plan", text: "Put your plan and your numbers in one place. We prepare your business plan, financial model and valuation, ready for investors and lenders to check. You also get a plan your own team can run on." },
    { title: "Startup Registrations & Certificates", text: "Get your startup officially recognised from the start. We help you get early certificates such as DPIIT Startup India recognition, MSME (Udyam) registration, GST registration and others your sector needs. We prepare the papers, file the applications and follow up until they are done." },
    { title: "Angel Funding", text: "Raise your first cheque from people who invest early. We connect you with angel investors, angel networks and family offices that back young companies." },
  ],
  testimonials: [1, 2, 3].map((n) => ({ quote: `[Client testimonial ${n}]`, by: "[Name, company]" })),
  faqs: [
    { q: "Who is this service for?", a: "Founders and growing businesses preparing to raise equity, debt or grant funding." },
    { q: "Do you guarantee funding?", a: "No. Investors and lenders make their own decisions. Our work is to prepare you well and put you in front of suitable ones." },
    { q: "What should I have ready for the first call?", a: "A short description of your business, your current revenue or traction, how much you want to raise and what you will use it for." },
    { q: "What does it cost?", a: "Fees depend on the service and the size of the raise. We explain them in writing before any work starts." },
    { q: "How long does a raise take?", a: "It varies with your stage, sector and the type of funding. We give you an estimate after reviewing your business." },
  ],
  footer: {
    about: "Your Virtual Co-Founder for Compliance, Finance, Marketing and Fundraising.",
    company: [
      { label: "About", href: "/about" },
      { label: "Services", href: "#services" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Our Team", href: "/team" },
      { label: "Resources", href: "/resources" },
      { label: "Contact", href: "/contact" },
    ],
    email: "hello@founderstreet.in",
    phones: [
      { label: "+91 97176 86404", href: "tel:+919717686404" },
      { label: "+91 76785 58902", href: "tel:+917678558902" },
    ],
    hours: "Monday to Friday, 10:30 AM to 7:30 PM",
    offices: [
      { city: "New Delhi", address: "A-151, Defence Colony, New Delhi 110024" },
      { city: "Mumbai", address: "301A, Bhoomi Tower, Gurunarayan Road, Santacruz East, Mumbai 400055" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
    ],
  },
};

function Logo() {
  return (
    <a href="#top" className="nv-logo" aria-label="FounderStreet home">
      <Image src="/logos/founderstreet-icon.png" alt="" width={44} height={44} priority />
      <span>
        <b>FounderStreet</b>
        <small>One Stop For Startup Founders</small>
      </span>
    </a>
  );
}

const SERVICE_ICONS: Record<string, typeof TrendingUp> = {
  "Equity Funding": TrendingUp,
  "Grant Funding": Gift,
  "Debt Funding": Landmark,
  "Pitch Deck": Presentation,
  "Business Plan": FileText,
  "Startup Registrations & Certificates": BadgeCheck,
  "Angel Funding": HandCoins,
};

function Logos({ id, title, items, cols, prefix }: { id: string; title: string; items: string[]; cols: number; prefix: string }) {
  return (
    <section className="nv-section" id={id}>
      <h2 className="nv-h2">{title}</h2>
      <div className="nv-marquee">
        <ul className="nv-track">
          {[0, 1].map((copy) => items.map((name, i) => (
            <li key={copy + "-" + i} aria-hidden={copy === 1}>
              <div className="nv-logo-tile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/logos/partners/${prefix}-${i + 1}.png`} alt={copy === 1 ? "" : name || "Partner logo"} loading="lazy" />
              </div>
            </li>
          )))}
        </ul>
      </div>
    </section>
  );
}

export default function InvestorMeetingsPage() {
  const c = content;
  return (
    <div className="nv" id="top">
      <header className="nv-header">
        <div className="nv-wrap nv-header-row">
          <Logo />
          <nav className="nv-nav" aria-label="Main">
            {c.nav.map((n) => (
              <a key={n.label} href={n.href} className="nv-link">{n.label}</a>
            ))}
          </nav>
          <div className="nv-header-right">
            
            <span className="nv-desktop">
              <CallbackButton className="nv-btn">Get a Callback</CallbackButton>
            </span>
            <MobileMenu nav={c.nav} phone={c.phone} phoneHref={c.phoneHref} logo={<Logo />} />
          </div>
        </div>
      </header>

      <InvestorMotion />
      <main id="main">
        <section className="nv-mesh">
          <div className="nv-wrap nv-hero">
            <div className="nv-rise">
              <h1>{c.hero.title}</h1>
              <p className="nv-hero-sub">{c.hero.subtitle}</p>
              <div style={{ marginTop: "1.5rem" }}>
                <CallbackButton className="nv-btn nv-btn-lg">Get a Callback</CallbackButton>
              </div>
            </div>
            <figure className="nv-rise">
              <div className="nv-hero-img" role="img" aria-label="Image to be added">
                <span>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="1.5" /><path d="m21 15-5-5L5 21" /></svg>
                  {c.hero.imageNote}
                </span>
              </div>
              <figcaption>{c.hero.caption}</figcaption>
            </figure>
          </div>
        </section>

        <section className="nv-stats">
          <dl className="nv-wrap">
            {c.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Logos id="startup-portfolio" title="Startup Portfolio" items={c.portfolio} cols={4} prefix="startup" />
        <Logos id="equity-partners" title="Equity Partners" items={c.equity} cols={5} prefix="equity" />
        <Logos id="debt-partners" title="Debt Partners" items={c.debt} cols={5} prefix="debt" />

        <section className="nv-section" id="services">
          <h2 className="nv-h2">Our Services</h2>
          <ul className="nv-services">
            {c.services.map((s) => (
              <li key={s.title}>
                <span className="nv-svc-icon" aria-hidden="true">{(() => { const I = SERVICE_ICONS[s.title] ?? TrendingUp; return <I size={26} strokeWidth={1.8} />; })()}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="nv-section" id="testimonials">
          <h2 className="nv-h2">Testimonials</h2>
          <ul className="nv-quotes">
            {c.testimonials.map((t, i) => (
              <li key={i}>
                <p className="nv-quote-text">{t.quote}</p>
                <p className="nv-quote-by">{t.by}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="nv-section" id="faqs">
          <h2 className="nv-h2">Frequently Asked Questions</h2>
          <div className="nv-faq">
            {c.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="nv-footer">
        <div className="nv-wrap nv-footer-grid">
          <div className="nv-f-brand">
            <Logo />
            <p>{c.footer.about}</p>
            <div className="nv-social">
              <a href="https://www.linkedin.com/company/founderstreet-in/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon className="nv-social-icon" /></a>
              <a href="https://www.instagram.com/founderstreet.in/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon className="nv-social-icon" /></a>
            </div>
          </div>
          <nav className="nv-f-col nv-f-company" aria-label="Company">
            <p>Company</p>
            <ul>
              {c.footer.company.map((l) => (
                <li key={l.label}><a href={l.href} className="nv-link">{l.label}</a></li>
              ))}
            </ul>
          </nav>
          <nav className="nv-f-col nv-f-services" aria-label="Services">
            <p>Services</p>
            <ul>
              {c.services.map((s) => (
                <li key={s.title}><a href="#services" className="nv-link">{s.title}</a></li>
              ))}
            </ul>
          </nav>
          <div className="nv-f-col nv-f-touch">
            <p>Get in Touch</p>
            <ul>
              <li><a href={`mailto:${c.footer.email}`}>{c.footer.email}</a></li>
              {c.footer.phones.map((ph) => (
                <li key={ph.label}><a href={ph.href}>{ph.label}</a></li>
              ))}
              <li className="nv-dim">{c.footer.hours}</li>
              {c.footer.offices.map((o) => (
                <li key={o.city} style={{ paddingTop: "0.5rem" }}>
                  <b>{o.city}</b>
                  <br />
                  <address className="nv-dim">{o.address}</address>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="nv-footer-bar">
          <div className="nv-wrap">
            <p>© {new Date().getFullYear()} FounderStreet. All rights reserved.</p>
            <div>
              {c.footer.legal.map((l) => (
                <Link key={l.label} href={l.href}>{l.label}</Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <a href={c.whatsappHref} className="nv-wa" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon size={26} />
      </a>
      <CallbackModal />
    </div>
  );
}
