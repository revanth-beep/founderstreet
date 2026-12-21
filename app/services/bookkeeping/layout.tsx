import { BreadcrumbSchema } from "@/components/seo/JsonLd";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Book-keeping & Taxation", path: "/services/bookkeeping" }]} />
      {children}
    </>
  );
}
