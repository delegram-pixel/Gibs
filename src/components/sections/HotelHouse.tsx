import { ArrowUpRight, Plus } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HotelPhoto } from "@/components/HotelPhoto";
import { SiteLink } from "@/components/SiteLink";
import { guestGuide, hotel } from "@/lib/hotel";

export function HotelHouse() {
  return (
    <section className="house-section site-gutter" id="house" aria-labelledby="house-title">
      <ScrollReveal className="house-frame">
        <HotelPhoto className="house-image" photo="exterior" sizes="(min-width: 760px) 40vw, 100vw" />
      </ScrollReveal>
      <ScrollReveal className="house-content">
        <h2 id="house-title">Inside The Gibs</h2>
        <p>{hotel.about}</p>
        <SiteLink className="text-link" href="about/">About the hotel <ArrowUpRight size={15} /></SiteLink>
        <div id="guide" className="guest-guide">
          <h3>Guest guide</h3>
          {guestGuide.map(({ title, text }) => (
            <details key={title}>
              <summary>{title}<Plus size={18} /></summary>
              <p>{text}</p>
            </details>
          ))}
          <SiteLink className="text-link" href="guest-information/">All guest information <ArrowUpRight size={15} /></SiteLink>
        </div>
      </ScrollReveal>
    </section>
  );
}
