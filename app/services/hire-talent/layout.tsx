import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Hire Talent", path: "/services/hire-talent" }]} />
      {children}
    </>
  );
}
