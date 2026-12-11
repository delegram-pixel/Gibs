import Image from "next/image";
import { SiteLink } from "@/components/SiteLink";

export function HotelBrand({ root = "" }: { root?: string }) {
  return (
    <SiteLink className="hotel-brand" href={root + "#top"} aria-label="The Gibs Hotel, home">
      <Image src={root + "images/gibs/logo.png"} alt="The Gibs" width={109} height={46} unoptimized />
      <span>Hotel</span>
    </SiteLink>
  );
}
