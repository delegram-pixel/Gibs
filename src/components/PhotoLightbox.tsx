"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { HotelPhoto } from "@/components/HotelPhoto";
import { hotelPhotos, type PhotoId } from "@/lib/hotel-photos";

type Props = {
  photos: PhotoId[];
  index: number;
  root: string;
  onChange: (index: number) => void;
  onClose: () => void;
};

export function PhotoLightbox({ photos, index, root, onChange, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const current = photos[index];
  useEffect(() => { dialog.current?.showModal(); }, []);

  function move(step: number) {
    onChange((index + step + photos.length) % photos.length);
  }

  return (
    <dialog ref={dialog} className="hotel-lightbox" aria-label="Hotel photographs" onClose={onClose}
      onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      <button type="button" className="dialog-close" aria-label="Close photograph" onClick={() => dialog.current?.close()}><X size={21} /></button>
      <HotelPhoto root={root} photo={current} loading="eager" sizes="100vw" className="lightbox-image" />
      <div className="lightbox-controls">
        <p aria-live="polite">{hotelPhotos[current].title} <span>{index + 1} / {photos.length}</span></p>
        {photos.length > 1 && <div className="flex gap-2">
          <button type="button" className="circle-button" aria-label="Previous photograph" onClick={() => move(-1)}><ArrowLeft size={18} /></button>
          <button type="button" className="circle-button" aria-label="Next photograph" onClick={() => move(1)}><ArrowRight size={18} /></button>
        </div>}
      </div>
    </dialog>
  );
}
