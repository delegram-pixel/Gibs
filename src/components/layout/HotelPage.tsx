import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HotelPhoto } from "@/components/HotelPhoto";
import { SiteLink } from "@/components/SiteLink";
import type { PhotoId } from "@/lib/hotel-photos";

type Props = { title: string; intro: string; photo?: PhotoId; children: ReactNode };

export function HotelPage({ title, intro, photo, children }: Props) {
  return (
    <>
      <SiteHeader root="../" />
      <main id="main" className="hotel-page">
        <div className={photo ? "page-heading has-photo" : "page-heading"}>
          <div className="page-heading-copy site-gutter">
            <SiteLink href="../" className="return-link"><ArrowLeft size={15} />Home</SiteLink>
            <h1>{title}</h1>
            <p>{intro}</p>
          </div>
          {photo && <HotelPhoto root="../" photo={photo} className="page-heading-image" sizes="(min-width: 760px) 50vw, 100vw" loading="eager" fetchPriority="high" />}
        </div>
        {children}
      </main>
      <SiteFooter root="../" />
    </>
  );
}
