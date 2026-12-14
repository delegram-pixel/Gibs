"use client";

import { useState } from "react";
import { Expand, Play } from "lucide-react";
import { HotelPhoto } from "@/components/HotelPhoto";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { hotel } from "@/lib/hotel";
import { hotelPhotos, hotelPhotoIds, photoCategories, type PhotoCategory, type PhotoId } from "@/lib/hotel-photos";

const openingPhotos: PhotoId[] = ["reception", "executive-suite", "red-lounge", "rooftop-pool", "entrance", "coffee"];
const gallery = [...openingPhotos, ...hotelPhotoIds.filter((id) => !openingPhotos.includes(id))];
const categories = ["All", ...photoCategories] as const;

export function HotelGallery() {
  const [category, setCategory] = useState<PhotoCategory | "All">("All");
  const [openPhoto, setOpenPhoto] = useState<number | null>(null);
  const visible = category === "All" ? gallery : gallery.filter((id) => hotelPhotos[id].category === category);
  return (
    <section className="gallery-section site-gutter" aria-label="Photo gallery">
      <div className="gallery-toolbar">
        <div className="gallery-filters" role="group" aria-label="Filter photographs">
          {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <a className="text-link" href={hotel.film}><Play size={15} />Watch the hotel film</a>
      </div>
      <p className="sr-only" role="status">{visible.length} photographs</p>
      <div className="property-gallery">
        {visible.map((id, index) => <button key={id} type="button" className="gallery-tile" onClick={() => setOpenPhoto(index)} aria-label={"Open photograph: " + hotelPhotos[id].title}>
          <span className="gallery-crop"><HotelPhoto root="../" photo={id} sizes="(min-width: 1000px) 30vw, (min-width: 600px) 45vw, 94vw" loading={index < 3 ? "eager" : "lazy"} /></span>
          <span className="gallery-title">{hotelPhotos[id].title}<Expand size={15} /></span>
        </button>)}
      </div>
      {openPhoto !== null && <PhotoLightbox photos={visible} root="../" index={openPhoto} onChange={setOpenPhoto} onClose={() => setOpenPhoto(null)} />}
    </section>
  );
}
