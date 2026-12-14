import { ArrowUpRight } from "lucide-react";
import { HotelPage } from "@/components/layout/HotelPage";
import { HotelPhoto } from "@/components/HotelPhoto";
import { SiteLink } from "@/components/SiteLink";
import { services } from "@/lib/hotel";

export const metadata = { title: "Dining & leisure", description: "Chinese dining, the Gibs Bar, rooftop coffee, a swimming pool and fitness facilities in Port Harcourt." };

export default function DiningPage() {
  const groups = [
    { title: "Eat & drink", id: "dining", items: services.slice(0, 4) },
    { title: "Pool & gym", id: "leisure", items: services.slice(4) },
  ];
  return (
    <HotelPage title="Dining & leisure" photo="restaurant-room" intro="Chinese dining, coffee on the rooftop and a pool above the city. Spend the day at The Gibs.">
      {groups.map(({ title, id, items }) => (
        <section className="information-section site-gutter service-section" key={id} id={id}>
          <h2>{title}</h2>
          <div className="service-grid">{items.map((service) => (
            <article key={service.name} className="service-card">
              <HotelPhoto root="../" photo={service.photo} sizes="(min-width: 760px) 43vw, 94vw" />
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </article>
          ))}</div>
        </section>
      ))}
      <div className="page-end site-gutter"><SiteLink href="../gallery/" className="text-link">See the hotel gallery <ArrowUpRight size={16} /></SiteLink></div>
    </HotelPage>
  );
}
