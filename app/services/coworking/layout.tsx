import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Co-working Spaces", path: "/services/coworking" }]} />
      {children}
    </>
  );
}
