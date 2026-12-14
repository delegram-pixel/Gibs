"use client";

import { useSyncExternalStore, type ComponentPropsWithoutRef } from "react";
import { staySearch, usePlannedStay } from "@/hooks/use-planned-stay";

const subscribe = () => () => {};
const isOffline = () => window.location.protocol === "file:";
const serverSnapshot = () => false;

export function SiteLink({ href, ...props }: ComponentPropsWithoutRef<"a"> & { href: string }) {
  const offline = useSyncExternalStore(subscribe, isOffline, serverSnapshot);
  // A file browser needs an explicit document when following a directory link.
  const target = offline ? href.replace(/\/(?=[?#]|$)/, "/preview.html") : href;
  return <a {...props} href={target} />;
}

export function RoomsLink({ root = "", ...props }: Omit<ComponentPropsWithoutRef<"a">, "href"> & { root?: string }) {
  const stay = usePlannedStay();
  const href = root ? root + staySearch(stay) + "#rooms" : "#rooms";
  return <SiteLink {...props} href={href} />;
}
