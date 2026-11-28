"use client";

import { useSyncExternalStore, type ComponentPropsWithoutRef } from "react";

const subscribe = () => () => {};
const isOffline = () => window.location.protocol === "file:";
const serverSnapshot = () => false;

export function SiteLink({ href, ...props }: ComponentPropsWithoutRef<"a"> & { href: string }) {
  const offline = useSyncExternalStore(subscribe, isOffline, serverSnapshot);
  // A file browser needs an explicit document when following a directory link.
  const target = offline ? href.replace(/\/(?=[?#]|$)/, "/preview.html") : href;
  return <a {...props} href={target} />;
}
