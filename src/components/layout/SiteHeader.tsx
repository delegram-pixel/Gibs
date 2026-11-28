"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiteLink } from "@/components/SiteLink";
import { HotelBrand } from "@/components/HotelBrand";
import { hotelNavigation } from "@/lib/hotel";

export function SiteHeader({ root = "" }: { root?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header" id="top" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }}>
      <div className="header-inner site-gutter">
        <HotelBrand root={root} />
        <nav aria-label="Main navigation" id="main-nav" className={open ? "hotel-nav is-open" : "hotel-nav"}>
          {hotelNavigation.map(({ href, label }) =>
            <SiteLink key={href} href={root + href} onClick={() => setOpen(false)}>{label}</SiteLink>
          )}
        </nav>
        <div className="header-actions flex items-center gap-3">
          <a className="button button-green" href="#stay" onClick={() => setOpen(false)}>Plan your stay <ArrowUpRight size={16} /></a>
          <button id="menu-toggle" type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-controls="main-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className="menu-lines" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
