import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Pitch Deck & Valuation", path: "/services/pitch-deck" }]} />
      {children}
    </>
  );
}
