"use client";

import { usePathname } from "next/navigation";
import ScrollReveal from "@/components/layout/ScrollReveal";

/** Hides the public navbar and footer on admin pages without making every page dynamic. */
export default function ChromeShell({
  header,
  footer,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  // Admin and stand-alone landing pages bring their own header and footer.
  const path = usePathname();
  if (path.startsWith("/admin") || path.startsWith("/investor-meetings")) return <>{children}</>;
  return (
    <>
      <ScrollReveal />
      {header}
      <main>{children}</main>
      {footer}
    </>
  );
}
