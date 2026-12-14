import { ArrowUpRight } from "lucide-react";
import { HotelPage } from "@/components/layout/HotelPage";
import { HotelPhoto } from "@/components/HotelPhoto";
import { SiteLink } from "@/components/SiteLink";
import { hotel, mission, values } from "@/lib/hotel";

export const metadata = { title: "About us", description: "Meet The Gibs Hotel in GRA Phase II, Port Harcourt, and explore its vision, mission and values." };

export default function AboutPage() {
  return (
    <HotelPage title="About The Gibs" photo="reception" intro={hotel.about}>
      <section className="information-section site-gutter">
        <div className="reading-columns">
          <div>
            <h2>At the hotel</h2>
            <p>Eat, drink and relax in one place. RED Chinese Dish &amp; Lounge, The Gibs Bar, The Gibs Confectionery and the rooftop Coffee Stand are all here, along with a swimming pool and gymnasium for guests.</p>
            <SiteLink className="text-link" href="../dining-and-leisure/">Explore dining &amp; leisure <ArrowUpRight size={16} /></SiteLink>
          </div>
          <div>
            <h2>Our vision &amp; mission</h2>
            <ul className="lined-list">{mission.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="values-section house-section site-gutter">
        <div className="house-frame"><HotelPhoto root="../" photo="lobby-art" className="house-image" sizes="(min-width: 760px) 40vw, 100vw" /></div>
        <div className="house-content">
          <h2>Our values</h2>
          <p>“Nesting International Standards with African Hospitality.”</p>
          <ul className="values-list">{values.map((value) => <li key={value}>{value}</li>)}</ul>
        </div>
      </section>
    </HotelPage>
  );
}
