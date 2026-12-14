"use client";

import { useRef } from "react";
import { ArrowUpRight, BedDouble, Box, Wifi } from "lucide-react";
import { HotelPhoto } from "@/components/HotelPhoto";
import { revealOnEntry } from "@/components/ScrollReveal";
import { SiteLink } from "@/components/SiteLink";
import { StayForm } from "@/components/StayForm";
import { setPlannedStay, staySearch, usePlannedStay } from "@/hooks/use-planned-stay";
import { rooms, roomRate } from "@/lib/hotel";
import { staySummary } from "@/lib/stay";

export function RoomsAndPlanner() {
  const stay = usePlannedStay();
  const resultsTitle = useRef<HTMLHeadingElement>(null);
  const search = staySearch(stay);

  return (
    <>
      <StayForm stay={stay} onStayChange={(value) => {
        setPlannedStay(value);
        if (value) {
          resultsTitle.current?.focus({ preventScroll: true });
          document.getElementById("rooms")?.scrollIntoView();
        }
      }} />
      <section id="rooms" className="rooms-section site-gutter" aria-labelledby="rooms-title">
        <div className="rooms-heading" ref={revealOnEntry}>
          <h2 id="rooms-title" ref={resultsTitle} tabIndex={-1}>Rooms &amp; suites</h2>
          {stay ? (
            <div className="search-summary" role="status">
              <p>{staySummary(stay)}<br />Choose a room to enquire about these dates.</p>
              <button type="reset" form="stay-form">Clear dates</button>
            </div>
          ) : <p>Explore five room types and their published nightly rates. Reservations will confirm the rate for your dates.</p>}
        </div>
        <div className="rooms-grid">
          {rooms.map((room) => {
            const roomHref = "rooms/" + room.id + "/" + search;
            return (
              <article className="room-card" key={room.id} ref={revealOnEntry}>
                <SiteLink className="room-card-link" href={roomHref} aria-label={"View " + room.name}>
                  <span className="room-image-wrap"><HotelPhoto photo={room.photo} sizes="(min-width: 760px) 30vw, 94vw" /></span>
                  <span className="room-card-title">{room.name}<span className="room-open"><ArrowUpRight size={18} /></span></span>
                  <span className="room-meta"><span><BedDouble />{roomRate(room)} / night</span><span><Wifi />Wi-Fi</span></span>
                </SiteLink>
                <SiteLink className="room-tour-link" href={roomHref + "#tour"} aria-label={"Take the 3D tour of " + room.name}>
                  <Box size={15} />3D tour
                </SiteLink>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
