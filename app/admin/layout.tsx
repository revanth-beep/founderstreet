import type { Metadata } from "next";
import "./admin-panel.css";

// Admin screens show live data, so never cache them.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { default: "CMS Admin", template: "%s | FounderStreet Admin" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
