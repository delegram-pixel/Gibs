import { HotelPage } from "@/components/layout/HotelPage";
import { HotelGallery } from "@/components/HotelGallery";

export const metadata = { title: "Photo gallery", description: "Photographs of The Gibs Hotel, its rooms, dining areas and rooftop facilities in Port Harcourt." };

export default function GalleryPage() {
  return (
    <HotelPage title="Hotel gallery" intro="Step inside the rooms, visit the dining spaces and take a look around the rooftop.">
      <HotelGallery />
    </HotelPage>
  );
}
