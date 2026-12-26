import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ParallaxRoot } from "@/components/layout/ParallaxRoot";
import { DonationFollowAd } from "@/components/ui/DonationFollowAd";

export default function MainSiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <ParallaxRoot>
      <div className="font-body flex min-h-full flex-1 flex-col bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Aller au contenu / Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1 w-full overflow-x-clip">
          {children}
        </main>
        <SiteFooter />
        <DonationFollowAd />
      </div>
    </ParallaxRoot>
  );
}
