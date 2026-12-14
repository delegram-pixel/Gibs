"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { RoomsLink, SiteLink } from "@/components/SiteLink";
import { HotelBrand } from "@/components/HotelBrand";
import { hotelNavigation } from "@/lib/hotel";

export function SiteHeader({ root = "", stayHref = root + "#stay" }: { root?: string; stayHref?: string }) {
  const [open, setOpen] = useState(false);
  const navigation = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (open) navigation.current?.querySelector("a")?.focus({ preventScroll: true });
  }, [open]);

  return (
    <header className="site-header" id="top" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
    }} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        closeMenu();
        toggle.current?.focus();
      }
    }}>
      <div className="header-inner site-gutter">
        <HotelBrand root={root} />
        <nav ref={navigation} aria-label="Main navigation" id="main-nav" className={open ? "hotel-nav is-open" : "hotel-nav"}>
          {hotelNavigation.map(({ href, label }) => href === "#rooms"
            ? <RoomsLink key={href} root={root} onClick={closeMenu}>{label}</RoomsLink>
            : <SiteLink key={href} href={root + href} onClick={closeMenu}>{label}</SiteLink>
          )}
        </nav>
        <div className="header-actions flex items-center gap-3">
          <SiteLink className="button button-green" href={stayHref} onClick={closeMenu}>Plan your stay <ArrowUpRight size={16} /></SiteLink>
          <button ref={toggle} id="menu-toggle" type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-controls="main-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className="menu-lines" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
