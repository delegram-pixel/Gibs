import { ArrowUp } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteLink } from "@/components/SiteLink";
import { HotelBrand } from "@/components/HotelBrand";
import { hotel } from "@/lib/hotel";

export function SiteFooter({ root = "" }: { root?: string }) {
  return (
    <footer className="hotel-footer site-gutter">
      <div className="footer-line">
        <HotelBrand root={root} />
        <nav className="footer-links" aria-label="Footer navigation">
          <SiteLink href={root + "about/"}>About us</SiteLink>
          <SiteLink href={root + "guest-information/"}>Guest information</SiteLink>
          <SiteLink href={root + "guest-information/#offers"}>Special offers</SiteLink>
          <SiteLink href={root + "contact/"}>Contact</SiteLink>
          <a href={hotel.terms}>Terms &amp; conditions</a>
        </nav>
        <a className="back-top" href="#top">Back to top <ArrowUp size={15} /></a>
      </div>
      <ScrollReveal className="footer-base">
        <span>© {hotel.company}</span>
        <a href={hotel.telephone}>{hotel.phone}</a>
        <a href={hotel.mapsListing}>{hotel.location}</a>
      </ScrollReveal>
    </footer>
  );
}
