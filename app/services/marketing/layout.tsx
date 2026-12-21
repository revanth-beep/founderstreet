import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Brand & Digital Marketing", path: "/services/marketing" }]} />
      {children}
    </>
  );
}
