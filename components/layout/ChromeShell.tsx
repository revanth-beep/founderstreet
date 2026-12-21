"use client";

import { usePathname } from "next/navigation";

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
  if (usePathname().startsWith("/admin")) return <>{children}</>;
  return (
    <>
      {header}
      <main>{children}</main>
      {footer}
    </>
  );
}
