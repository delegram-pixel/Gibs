"use client";

import { useRef, useSyncExternalStore } from "react";
import { Box, Expand, ImageIcon, X } from "lucide-react";
import { ReferenceImage } from "@/components/ReferenceImage";
import { RoomTour } from "@/components/tour/RoomTour";
import type { Room } from "@/lib/hotel";

function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}
const tourSelected = () => window.location.hash === "#tour";
const photoDefault = () => false;

export function RoomGallery({ room }: { room: Room }) {
  const tour = useSyncExternalStore(subscribe, tourSelected, photoDefault);
  const lightbox = useRef<HTMLDialogElement>(null);
  return (
    <section className="room-gallery" aria-label={room.name + " gallery"}>
      <span id="tour" className="viewer-anchor" /><span id="photo" className="viewer-anchor" />
      <div className="viewer-toolbar">
        <div className="viewer-modes" role="group" aria-label="Room views">
          <a className={tour ? "" : "active"} aria-current={!tour ? "true" : undefined} href="#photo"><ImageIcon size={17} />Photograph</a>
          <a className={tour ? "active" : ""} aria-current={tour ? "true" : undefined} href="#tour"><Box size={17} />3D tour</a>
        </div>
        {!tour && <button className="enlarge-photo" type="button" onClick={() => lightbox.current?.showModal()}><Expand size={16} /><span>Full photograph</span></button>}
        {tour && <span className="model-note">Illustrated bedroom layout</span>}
      </div>
      {tour ? <RoomTour room={room} /> : <div className="detail-photo">
        <ReferenceImage name={room.image} root="../../" alt={room.alt} loading="eager" fetchPriority="high" sizes="94vw" />
      </div>}
      <dialog ref={lightbox} aria-label={room.name + " full photograph"} className="photo-lightbox" onClick={(event) => { if (event.target === lightbox.current) lightbox.current?.close(); }}>
        <button type="button" aria-label="Close full photograph" className="dialog-close" onClick={() => lightbox.current?.close()}><X size={21} /></button>
        <ReferenceImage root="../../" name={room.image} alt={room.alt} sizes="100vw" />
      </dialog>
    </section>
  );
}
