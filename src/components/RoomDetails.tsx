"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, BedDouble, Download, UsersRound, X } from "lucide-react";
import { ReferenceImage } from "@/components/ReferenceImage";
import type { Room } from "@/lib/hotel";
import { downloadStayPlan, staySummary, type Stay } from "@/lib/stay";

type RoomDetailsProps = { room: Room; stay: Stay | null; onClose: () => void; onPlan: () => void };

export function RoomDetails({ room, stay, onClose, onPlan }: RoomDetailsProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.showModal(); }, []);
  return (
    <dialog ref={dialog} className="room-dialog" aria-labelledby="room-title" onClose={onClose}
      onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}>
      <article>
        <div className="dialog-photo">
          <ReferenceImage name={room.image} alt={room.alt} loading="eager" sizes="(max-width: 680px) 92vw, 620px" />
          <button className="dialog-close" aria-label="Close room details" onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        <div className="dialog-content">
          <h2 id="room-title">{room.name}</h2>
          <div className="room-meta"><span><UsersRound /> Up to {room.capacity}</span><span><BedDouble /> {room.bed}</span><span>{room.area}</span></div>
          <p>{room.description}</p>
          <ul className="room-amenities">{room.amenities.map((item) => <li key={item}>{item}</li>)}</ul>
          {stay ? (
            <div className="dialog-plan">
              <strong>{staySummary(stay)}</strong>
              <p>Save these details as a personal itinerary. Reservations are separate.</p>
              <button type="button" className="button button-green" onClick={() => downloadStayPlan(room, stay)}>Download stay plan <Download size={16} /></button>
            </div>
          ) : (
            <button type="button" className="button button-green" onClick={() => { dialog.current?.close(); onPlan(); }}>Plan this room <ArrowUpRight size={16} /></button>
          )}
        </div>
      </article>
    </dialog>
  );
}
