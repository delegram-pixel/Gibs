import { hotel, roomRate, type Room } from "@/lib/hotel";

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
  return new Intl.DateTimeFormat("en-GB", {
    month: "short", day: "numeric", ...(withYear && { year: "numeric" }),
  }).format(new Date(date + "T12:00:00"));
}

export function staySummary(stay: Stay) {
  return dateLabel(stay.arrival, true) + " – " + dateLabel(stay.departure, true) +
    " · " + guestLabel(stay.guests);
}

export function guestLabel(count: number) {
  return count === 4 ? "4+ guests" : count + (count === 1 ? " guest" : " guests");
}

export function reservationEmail(room: Room, stay?: Stay | null) {
  const subject = "Reservation enquiry · " + room.name;
  const body = [
    "Hello The Gibs Hotel,", "",
    "I would like to enquire about the " + room.name + ".",
    ...(stay ? ["My stay: " + staySummary(stay) + "."] : []),
    "Please confirm availability and the current rate. Thank you.",
  ].join("\n");
  return "mailto:" + hotel.reservations + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

export function downloadStayPlan(room: Room, stay: Stay) {
  const content = [
    hotel.name, hotel.address, "",
    "Your stay plan", room.name, staySummary(stay), roomRate(room) + " per night (published room-only rate)",
    "", room.description, "",
    "Check-in from 1 pm. Check-out by noon.",
    "Contact the reservation desk to confirm availability and your rate.",
    hotel.phone, hotel.reservations, hotel.booking,
  ].join("\n");
  const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "gibs-hotel-" + room.id + "-" + stay.arrival + ".txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
