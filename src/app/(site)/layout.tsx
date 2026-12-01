import ScrollToTop from "@/components/global/ScrollToTop";
import SkipLink from "@/components/global/SkipLink";
import SiteFooter from "@/components/global/SiteFooter";
import SiteHeader from "@/components/global/SiteHeader";
import WhatsAppChat from "@/components/global/WhatsAppChat";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
      <ScrollToTop />
      <WhatsAppChat />
    </>
  );
}
