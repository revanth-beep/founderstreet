import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "AI Pitch Deck Analyzer", path: "/services/ai-pitch-deck" }]} />
      {children}
    </>
  );
}
