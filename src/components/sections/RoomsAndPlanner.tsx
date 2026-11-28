"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, BedDouble, Box, UsersRound } from "lucide-react";
import { ReferenceImage } from "@/components/ReferenceImage";
import { revealOnEntry } from "@/components/ScrollReveal";
import { SiteLink } from "@/components/SiteLink";
import { StayForm } from "@/components/StayForm";
import { rooms } from "@/lib/hotel";
import { staySummary, type Stay } from "@/lib/stay";

export function RoomsAndPlanner() {
  const [stay, setStay] = useState<Stay | null>(null);
  const resultsTitle = useRef<HTMLHeadingElement>(null);
  const results = stay ? rooms.filter((room) => room.capacity >= stay.guests) : rooms;
  const search = stay ? "?" + new URLSearchParams({
    arrival: stay.arrival, departure: stay.departure, guests: String(stay.guests),
  }).toString() : "";

  return (
    <>
      <StayForm onStay={(value) => {
        setStay(value);
        resultsTitle.current?.focus({ preventScroll: true });
        document.getElementById("rooms")?.scrollIntoView();
      }} />
      <section id="rooms" className="rooms-section site-gutter" aria-labelledby="rooms-title">
        <div className="rooms-heading" ref={revealOnEntry}>
          <h2 id="rooms-title" ref={resultsTitle} tabIndex={-1}>Rooms &amp; suites</h2>
          {stay ? (
            <div className="search-summary" role="status">
              <p>{results.length} {results.length === 1 ? "room fits" : "rooms fit"} your party<br />{staySummary(stay)}</p>
              <button type="button" onClick={() => setStay(null)}>Show all rooms</button>
            </div>
          ) : <p>Choose a sunlit double, a quiet corner,<br className="desktop-break" /> or a suite with room to linger.</p>}
        </div>
        <div className="rooms-grid">
          {results.map((room) => (
            <article className="room-card" key={room.id} ref={revealOnEntry}>
              <SiteLink className="room-card-link" href={"rooms/" + room.id + "/" + search} aria-label={"View " + room.name}>
                <span className="room-image-wrap"><ReferenceImage name={room.image} alt={room.alt} sizes="(min-width: 760px) 30vw, 94vw" /></span>
                <span className="room-card-title">{room.name}<span className="room-open"><ArrowUpRight size={18} /></span></span>
                <span className="room-meta"><span><UsersRound />Up to {room.capacity}</span><span><BedDouble />{room.bed}</span></span>
              </SiteLink>
              <SiteLink className="room-tour-link" href={"rooms/" + room.id + "/" + search + "#tour"} aria-label={"Take the 3D tour of " + room.name}><Box size={15} />3D tour</SiteLink>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
