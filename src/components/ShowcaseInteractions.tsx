"use client";

import Script from "next/script";
import { useState } from "react";

export function ShowcaseInteractions() {
  const [ready, setReady] = useState(false);

  function enableInteractions() {
    document.documentElement.classList.add("w-mod-js");
    if (navigator.maxTouchPoints)
      document.documentElement.classList.add("w-mod-touch");
    setReady(true);
  }

  return (
    <>
      <Script src="/scripts/jquery.min.js" onReady={enableInteractions} />
      {ready && <Script src="/scripts/webflow.js" />}
    </>
  );
}
