import type { ComponentPropsWithoutRef } from "react";
import { images, type ImageName } from "@/lib/images";

type ReferenceImageProps = Omit<
  ComponentPropsWithoutRef<"img">,
  "src" | "srcSet" | "alt"
> & {
  name: ImageName;
  root?: string;
  alt: string;
};

export function ReferenceImage({
  name,
  alt,
  root = "",
  loading = "lazy",
  ...attributes
}: ReferenceImageProps) {
  const image = images[name];
  const srcSet = "srcSet" in image ? image.srcSet.split(", ").map((entry) => root + entry).join(", ") : undefined;
  // The supplied WebP variants already match the reference's responsive image breakpoints.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...attributes} src={root + image.src} srcSet={srcSet} alt={alt} loading={loading} />;
}
