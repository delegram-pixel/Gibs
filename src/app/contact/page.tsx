import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { HotelPage } from "@/components/layout/HotelPage";
import { hotel, contactEmails } from "@/lib/hotel";

export const metadata = { title: "Contact & directions", description: "Find The Gibs Hotel on 9 Shell Location Road, Port Harcourt. Contact the front desk, reservations or sales." };

export default function ContactPage() {
  return (
    <HotelPage title="Contact The Gibs" photo="exterior" intro="Our team is ready to help with your booking and your stay.">
      <div className="information-section site-gutter reading-columns">
        <section>
          <h2>Find the hotel</h2>
          <address>{hotel.address}</address>
          <div className="enquiry-actions">
            <a href={hotel.directions} className="button button-green"><MapPin size={16} />Get directions</a>
            <a href={hotel.telephone} className="text-link"><Phone size={16} />{hotel.phone}</a>
          </div>
          <p className="mt-4">Google Maps lists The Gibs as a four-star hotel. Its guest rating was 4.4 out of 5 on <time dateTime="2026-12-10">10 December 2026</time>.</p>
          <a href={hotel.mapsListing} className="text-link">View the hotel on Google Maps <ArrowUpRight size={15} /></a>
        </section>
        <section>
          <h2>Get in touch</h2>
          <dl className="contact-directory">{contactEmails.map(({ label, email }) => <div key={email}>
            <dt>{label}</dt><dd><a href={"mailto:" + email}>{email}</a></dd>
          </div>)}</dl>
          <a href={hotel.booking} className="text-link">Open the hotel booking form <ArrowUpRight size={15} /></a>
        </section>
      </div>
    </HotelPage>
  );
}
