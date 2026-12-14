"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { StayForm } from "@/components/StayForm";
import { setPlannedStay, usePlannedStay } from "@/hooks/use-planned-stay";
import type { Room } from "@/lib/hotel";
import { downloadStayPlan, reservationEmail, staySummary } from "@/lib/stay";

export function RoomStay({ room }: { room: Room }) {
  const stay = usePlannedStay();
  return (
    <>
      <StayForm forRoom stay={stay} onStayChange={setPlannedStay} />
      {stay && <div className="itinerary-status site-gutter">
        <p role="status"><strong>{room.name}</strong> · {staySummary(stay)}</p>
        <p>Send these dates to reservations for availability and a confirmed rate.</p>
        <div className="enquiry-actions">
          <a href={reservationEmail(room, stay)} className="button button-green">Email reservations <ArrowUpRight size={16} /></a>
          <button type="button" className="text-link" onClick={() => downloadStayPlan(room, stay)}>Download stay plan <Download size={15} /></button>
        </div>
      </div>}
    </>
  );
}
