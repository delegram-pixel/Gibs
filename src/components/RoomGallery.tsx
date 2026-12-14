"use client";

import { useState, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight, Box, Expand, ImageIcon, Play } from "lucide-react";
import { HotelPhoto } from "@/components/HotelPhoto";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { RoomTour } from "@/components/tour/RoomTour";
import { hotel, type Room } from "@/lib/hotel";

function subscribeToHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}
const isTourSelected = () => window.location.hash === "#tour";
const defaultToPhoto = () => false;

export function RoomGallery({ room }: { room: Room }) {
  const tour = useSyncExternalStore(subscribeToHash, isTourSelected, defaultToPhoto);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const photos = [room.photo, ...(room.otherPhotos ?? [])];
  function move(step: number) {
    setIndex((current) => (current + step + photos.length) % photos.length);
  }
  return (
    <section className="room-gallery" aria-label={room.name + " gallery"} id="photo">
      <span id="tour" className="viewer-anchor" aria-hidden="true" />
      <div className="viewer-toolbar">
        <div className="viewer-modes" role="group" aria-label="Room views">
          <a href="#photo" aria-current={!tour ? "true" : undefined}><ImageIcon size={16} />Photograph</a>
          <a href="#tour" aria-current={tour ? "true" : undefined}><Box size={16} />3D tour</a>
        </div>
        <div className="viewer-actions">
          <a href={hotel.film}><Play size={15} />Hotel film</a>
          {!tour && <button className="enlarge-photo" type="button" aria-label="Full photograph" onClick={() => setOpen(true)}><Expand size={16} /><span>Full photograph</span></button>}
        </div>
      </div>
      {tour ? <RoomTour key={room.id} room={room} /> : (
        <div className="detail-photo">
          <HotelPhoto photo={photos[index]} root="../../" loading="eager" fetchPriority="high" sizes="94vw" />
          {photos.length > 1 && <div className="room-photo-controls">
            <button className="circle-button" type="button" aria-label="Previous room photograph" onClick={() => move(-1)}><ArrowLeft size={16} /></button>
            <span aria-live="polite">{index + 1} / {photos.length}</span>
            <button className="circle-button" type="button" aria-label="Next room photograph" onClick={() => move(1)}><ArrowRight size={16} /></button>
          </div>}
        </div>
      )}
      {!tour && open && <PhotoLightbox root="../../" photos={photos} index={index} onChange={setIndex} onClose={() => setOpen(false)} />}
    </section>
  );
}
