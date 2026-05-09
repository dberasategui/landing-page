import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { getSiteContent } from "@/lib/site";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = getSiteContent();

  return (
    <>
      <SiteHeader brand={site.brand} nav={site.nav} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter brand={site.brand} footer={site.footer} />
    </>
  );
}
