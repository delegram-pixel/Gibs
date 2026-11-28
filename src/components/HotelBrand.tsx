import Image from "next/image";

import { SiteLink } from "@/components/SiteLink";

export function HotelBrand({ root = "" }: { root?: string }) {
  return (
    <SiteLink className="hotel-brand inline-flex items-center gap-3" href={root + "#top"} aria-label="Alder House Hotel, home">
      <Image src={root + "images/alder-mark.svg"} alt="" width={40} height={48} unoptimized />
      <span className="brand-type">Alder House<span>Hotel</span></span>
    </SiteLink>
  );
}
