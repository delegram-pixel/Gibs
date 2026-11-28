import type { Room } from "@/lib/hotel";

export type Stay = { arrival: string; departure: string; guests: number };

export function localDate(value = new Date()) {
  return [
    value.getFullYear(),
    String(value.getMonth() + 1).padStart(2, "0"),
    String(value.getDate()).padStart(2, "0"),
  ].join("-");
}

export function nextDay(date: string) {
  const day = new Date(date + "T12:00:00");
  day.setDate(day.getDate() + 1);
  return localDate(day);
}

export function dateLabel(date: string, withYear = false) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", ...(withYear && { year: "numeric" }),
  }).format(new Date(date + "T12:00:00"));
}

export function staySummary(stay: Stay) {
  return dateLabel(stay.arrival, true) + " – " + dateLabel(stay.departure, true) +
    " · " + stay.guests + (stay.guests === 1 ? " guest" : " guests");
}

export function downloadStayPlan(room: Room, stay: Stay) {
  const content = [
    "Alder House Hotel", "Hudson Valley, New York", "",
    "Your stay plan", room.name, staySummary(stay), room.bed + " · " + room.area,
    "", room.description, ...room.amenities, "",
    "Check-in from 3 pm. Check-out by 11 am.",
    "This itinerary is for planning only. A reservation has not been made.",
  ].join("\n");
  const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "alder-house-" + room.id + "-" + stay.arrival + ".txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
