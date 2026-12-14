import type { ComponentPropsWithoutRef } from "react";
import { hotelPhotos, type PhotoId } from "@/lib/hotel-photos";

type Props = Omit<ComponentPropsWithoutRef<"img">, "src" | "srcSet" | "alt" | "width" | "height"> & {
  photo: PhotoId;
  root?: string;
};

export function HotelPhoto({ photo, root = "", loading = "lazy", sizes = "100vw", ...props }: Props) {
  const { alt, width, height } = hotelPhotos[photo];
  const base = root + "images/gibs/" + photo;
  const variants = [480, 960].filter((size) => size < width).map((size) => base + "-" + size + ".webp " + size + "w");
  variants.push(base + ".webp " + width + "w");

  // The static export includes these sizes for both HTTP and offline previews.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} src={base + ".webp"} srcSet={variants.join(", ")} sizes={sizes} width={width} height={height} alt={alt} loading={loading} />;
}
