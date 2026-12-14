"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { SiteLink } from "@/components/SiteLink";
import { HotelPhoto } from "@/components/HotelPhoto";
import { hotel, rooms } from "@/lib/hotel";

const gallery = [rooms[3], rooms[4], rooms[1]];

export function Hero() {
  const [slide, setSlide] = useState(0);
  const room = gallery[slide];
  const stage = useRef<HTMLDivElement>(null);
  const requested = useRef(0);

  async function turn(direction: number) {
    const next = (requested.current + direction + gallery.length) % gallery.length;
    requested.current = next;
    const image = stage.current?.querySelectorAll("img")[next];
    if (!image) return;
    try {
      await image.decode();
    } catch {
      if (requested.current === next) requested.current = slide;
      return;
    }
    if (requested.current === next) setSlide(next);
  }
  return (
    <section className="hotel-hero" aria-labelledby="hero-title">
      <div className="hero-panel">
        <div className="hero-copy">
          <h1 id="hero-title">
            <span className="hero-line"><span>The Gibs</span></span>{" "}
            <span className="hero-line"><em>Hotel</em></span>
          </h1>
          <p>Settle into one of 25 rooms and suites in GRA Phase II, with coffee on the rooftop and dinner at RED Chinese Dish &amp; Lounge.</p>
          <a href="#rooms" className="button button-outline">Explore the rooms <ArrowUpRight size={16} /></a>
        </div>
        <a className="hero-place flex items-center gap-2" href={hotel.mapsListing}><MapPin size={15} />{hotel.location}</a>
      </div>
      <div className="hero-gallery" role="region" aria-label="Guest room photographs" aria-roledescription="carousel">
        <div className="gallery-stage" ref={stage}>
          {gallery.map((item, index) => (
            <HotelPhoto key={item.id} photo={item.photo}
              aria-hidden={index !== slide} loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"} sizes="(min-width: 760px) 59vw, 100vw"
              className="hero-photo" />
          ))}
        </div>
        <div className="gallery-bar">
          <div className="gallery-caption flex items-center" aria-live="polite" aria-atomic="true">
            <span className="gallery-count">0{slide + 1} <span>/</span> 0{gallery.length}</span>
            <SiteLink className="gallery-name inline-flex items-center gap-2" href={"rooms/" + room.id + "/"} key={room.id}>{room.name}<ArrowUpRight size={15} /></SiteLink>
          </div>
          <div className="flex items-center gap-2">
            <button className="circle-button" type="button" aria-label="Previous room photo" onClick={() => turn(-1)}><ArrowLeft size={17} /></button>
            <button className="circle-button" type="button" aria-label="Next room photo" onClick={() => turn(1)}><ArrowRight size={17} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
