import { ArrowUp } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteLink } from "@/components/SiteLink";
import { HotelBrand } from "@/components/HotelBrand";
import { hotelNavigation } from "@/lib/hotel";

export function SiteFooter({ root = "" }: { root?: string }) {
  return (
    <footer className="hotel-footer site-gutter">
      <div className="footer-line">
        <HotelBrand root={root} />
        <nav className="footer-links" aria-label="Footer navigation">
          {hotelNavigation.map(({ href, label }) => <SiteLink key={href} href={root + href}>{label}</SiteLink>)}
        </nav>
        <a className="back-top" href="#top">Back to top <ArrowUp size={15} /></a>
      </div>
      <ScrollReveal className="footer-base"><span>Alder House Hotel</span><span>Hudson Valley, New York</span></ScrollReveal>
    </footer>
  );
}
