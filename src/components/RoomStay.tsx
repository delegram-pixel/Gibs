"use client";

import { useState, useSyncExternalStore } from "react";
import { StayForm } from "@/components/StayForm";
import type { Room } from "@/lib/hotel";
import { downloadStayPlan, localDate, staySummary, type Stay } from "@/lib/stay";

const subscribe = () => () => {};
const readSearch = () => window.location.search;
const empty = () => "";

function readStay(search: string, capacity: number): Stay | null {
  const params = new URLSearchParams(search);
  const arrival = params.get("arrival") ?? "";
  const departure = params.get("departure") ?? "";
  const guests = Number(params.get("guests"));
  const validDate = (date: string) => /^\d{4}-\d{2}-\d{2}$/.test(date) && localDate(new Date(date + "T12:00:00")) === date;
  return validDate(arrival) && validDate(departure) && arrival >= localDate() && departure > arrival &&
    Number.isInteger(guests) && guests >= 1 && guests <= capacity ? { arrival, departure, guests } : null;
}

export function RoomStay({ room }: { room: Room }) {
  const search = useSyncExternalStore(subscribe, readSearch, empty);
  const [saved, setSaved] = useState<Stay | null>(null);
  return (
    <>
      <StayForm key={search} forRoom capacity={room.capacity} initial={readStay(search, room.capacity)} onStay={(stay) => {
        downloadStayPlan(room, stay);
        setSaved(stay);
      }} />
      {saved && <p className="itinerary-status site-gutter" role="status">Your itinerary for {room.name} is ready. {staySummary(saved)}. Reservations are separate.</p>}
    </>
  );
}
