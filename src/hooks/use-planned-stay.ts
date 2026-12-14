"use client";

import { useSyncExternalStore } from "react";
import { localDate, type Stay } from "@/lib/stay";

const stayChange = "gibs:staychange";
const readSearch = () => window.location.search;
const serverSearch = () => "";

function subscribe(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener(stayChange, listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener(stayChange, listener);
  };
}

function validDate(date: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && localDate(new Date(date + "T12:00:00")) === date;
}

export function usePlannedStay(): Stay | null {
  const search = useSyncExternalStore(subscribe, readSearch, serverSearch);
  const params = new URLSearchParams(search);
  const arrival = params.get("arrival") ?? "";
  const departure = params.get("departure") ?? "";
  const guests = Number(params.get("guests"));
  return validDate(arrival) && validDate(departure) && arrival >= localDate() && departure > arrival &&
    Number.isInteger(guests) && guests >= 1 && guests <= 4 ? { arrival, departure, guests } : null;
}

export function staySearch(stay: Stay | null, search = "") {
  const params = new URLSearchParams(search);
  for (const field of ["arrival", "departure", "guests"] as const) {
    if (stay) params.set(field, String(stay[field]));
    else params.delete(field);
  }
  const query = params.toString();
  return query ? "?" + query : "";
}

export function setPlannedStay(stay: Stay | null) {
  const url = new URL(window.location.href);
  const search = staySearch(stay, url.search);
  if (search === url.search) return;
  url.search = search;
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(stayChange));
}
