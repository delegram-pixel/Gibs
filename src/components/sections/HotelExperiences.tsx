import { ArrowUpRight } from "lucide-react";
import { HotelPhoto } from "@/components/HotelPhoto";
import { SiteLink } from "@/components/SiteLink";

const experiences = [
  { photo: "red-lounge", title: "Dining at The Gibs", href: "dining-and-leisure/#dining" },
  { photo: "rooftop-pool", title: "Pool & gym", href: "dining-and-leisure/#leisure" },
] as const;

export function HotelExperiences() {
  return (
    <section className="information-section site-gutter" aria-labelledby="experiences-title">
      <div className="rooms-heading">
        <h2 id="experiences-title">Dining &amp; leisure</h2>
        <SiteLink href="gallery/" className="text-link">View the hotel gallery <ArrowUpRight size={16} /></SiteLink>
      </div>
      <div className="service-grid">{experiences.map(({ photo, title, href }) => (
        <SiteLink key={photo} className="room-card-link experience-card" href={href}>
          <span className="room-image-wrap"><HotelPhoto photo={photo} sizes="(min-width: 760px) 44vw, 94vw" /></span>
          <span className="room-card-title">{title}<span className="room-open"><ArrowUpRight size={17} /></span></span>
        </SiteLink>
      ))}</div>
    </section>
  );
}
