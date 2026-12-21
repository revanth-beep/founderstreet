import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AIWidget from "@/components/AIWidget";
import ChromeShell from "@/components/layout/ChromeShell";
import { getSiteContent } from "@/lib/site-content";

export default async function SiteChrome({ children }: { children: React.ReactNode }) {
  const site = await getSiteContent();
  return (
    <ChromeShell
      header={<Navbar cms={site.nav} />}
      footer={
        <>
          <Footer cms={site.footer} logoUrl={site.nav.logoUrl} />
          <AIWidget whatsappUrl={site.nav.whatsappUrl} />
        </>
      }
    >
      {children}
    </ChromeShell>
  );
}
