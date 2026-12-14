import { ArrowUpRight, Plus } from "lucide-react";
import { HotelPage } from "@/components/layout/HotelPage";
import { hotel, guestPolicies } from "@/lib/hotel";

export const metadata = { title: "Guest information & offers", description: "Arrival times, room rates, payment options, offers and guest policies at The Gibs Hotel." };

export default function GuestInformationPage() {
  return (
    <HotelPage title="Guest information" intro="Arrival times, room rates and practical details for your stay in Port Harcourt.">
      <div className="information-section site-gutter reading-columns">
        <section>
          <h2>Planning your stay</h2>
          <div className="guest-guide policy-guide">
            {guestPolicies.map(({ title, text }) => <details key={title}>
              <summary>{title}<Plus size={17} /></summary><p>{text}</p>
            </details>)}
          </div>
          <a href={hotel.guestPolicy} className="text-link">Read the full hotel policy <ArrowUpRight size={15} /></a>
        </section>
        <section id="offers" className="offers-panel">
          <h2>Special offers</h2>
          <p>The hotel is reviewing its room rates and offers. Contact reservations for the current rate on your travel dates.</p>
          <a className="text-link" href={hotel.telephone}>Call {hotel.phone} <ArrowUpRight size={15} /></a>
          <a className="text-link" href={"mailto:" + hotel.reservations}>Email reservations <ArrowUpRight size={15} /></a>
        </section>
      </div>
    </HotelPage>
  );
}
